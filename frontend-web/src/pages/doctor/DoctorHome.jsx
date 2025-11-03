/**
 * Doctor Home Dashboard
 */

import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { doctorAPI } from '../../services/api';
import toast from 'react-hot-toast';
import { FiCalendar, FiFileText, FiUsers } from 'react-icons/fi';

const DoctorHome = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    appointments: 0,
    prescriptions: 0
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const [appointments, prescriptions] = await Promise.all([
        doctorAPI.getAppointments(),
        doctorAPI.getPrescriptions()
      ]);
      setStats({
        appointments: appointments.data.count || 0,
        prescriptions: prescriptions.data.count || 0
      });
    } catch (error) {
      toast.error('Failed to load statistics');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Welcome, Dr. {user?.name}!</h1>
        <p className="text-gray-600 mt-2">Manage your consultations and patients</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Appointments</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.appointments}</p>
            </div>
            <FiCalendar className="w-12 h-12 text-primary-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Prescriptions</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.prescriptions}</p>
            </div>
            <FiFileText className="w-12 h-12 text-green-600" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorHome;

