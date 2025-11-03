/**
 * Patient Home Dashboard
 */

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { patientAPI } from '../../services/api';
import { FiCalendar, FiFileText, FiPackage, FiShoppingCart } from 'react-icons/fi';
import toast from 'react-hot-toast';

const PatientHome = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    appointments: 0,
    prescriptions: 0,
    orders: 0
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const [appointments, prescriptions] = await Promise.all([
        patientAPI.getAppointments(),
        patientAPI.getPrescriptions()
      ]);
      setStats({
        appointments: appointments.data.count || 0,
        prescriptions: prescriptions.data.count || 0,
        orders: 0 // TODO: Add orders API
      });
    } catch (error) {
      toast.error('Failed to load statistics');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Welcome, {user?.name}!</h1>
        <p className="text-gray-600 mt-2">Manage your healthcare appointments and prescriptions</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link to="/patient/appointments" className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Appointments</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.appointments}</p>
            </div>
            <FiCalendar className="w-12 h-12 text-primary-600" />
          </div>
        </Link>

        <Link to="/patient/prescriptions" className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Prescriptions</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.prescriptions}</p>
            </div>
            <FiFileText className="w-12 h-12 text-green-600" />
          </div>
        </Link>

        <Link to="/patient/orders" className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Orders</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.orders}</p>
            </div>
            <FiShoppingCart className="w-12 h-12 text-blue-600" />
          </div>
        </Link>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link
            to="/patient/doctors"
            className="flex items-center space-x-4 p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition"
          >
            <FiCalendar className="w-6 h-6 text-primary-600" />
            <div>
              <p className="font-medium text-gray-900">Book Appointment</p>
              <p className="text-sm text-gray-600">Find and book with a doctor</p>
            </div>
          </Link>

          <Link
            to="/patient/pharmacies"
            className="flex items-center space-x-4 p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition"
          >
            <FiPackage className="w-6 h-6 text-primary-600" />
            <div>
              <p className="font-medium text-gray-900">Find Pharmacy</p>
              <p className="text-sm text-gray-600">Search for medicines nearby</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PatientHome;

