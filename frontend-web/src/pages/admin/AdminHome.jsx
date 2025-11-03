/**
 * Admin Home Dashboard
 */

import { useState, useEffect } from 'react';
import { adminAPI } from '../../services/api';
import toast from 'react-hot-toast';
import { FiUsers, FiBarChart, FiCalendar } from 'react-icons/fi';

const AdminHome = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    setLoading(true);
    try {
      const response = await adminAPI.getAnalytics();
      setAnalytics(response.data.data);
    } catch (error) {
      toast.error('Failed to load analytics');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600 mt-2">System overview and analytics</p>
      </div>

      {analytics && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center space-x-3 mb-4">
              <FiUsers className="w-8 h-8 text-primary-600" />
              <div>
                <p className="text-gray-600 text-sm">Total Users</p>
                <p className="text-2xl font-bold">{analytics.users?.total || 0}</p>
              </div>
            </div>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span>Patients:</span>
                <span className="font-medium">{analytics.users?.byRole?.patients || 0}</span>
              </div>
              <div className="flex justify-between">
                <span>Doctors:</span>
                <span className="font-medium">{analytics.users?.byRole?.doctors || 0}</span>
              </div>
              <div className="flex justify-between">
                <span>Pharmacies:</span>
                <span className="font-medium">{analytics.users?.byRole?.pharmacies || 0}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center space-x-3 mb-4">
              <FiCalendar className="w-8 h-8 text-green-600" />
              <div>
                <p className="text-gray-600 text-sm">Appointments</p>
                <p className="text-2xl font-bold">{analytics.appointments?.total || 0}</p>
              </div>
            </div>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span>Pending:</span>
                <span className="font-medium">{analytics.appointments?.pending || 0}</span>
              </div>
              <div className="flex justify-between">
                <span>Completed:</span>
                <span className="font-medium">{analytics.appointments?.completed || 0}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center space-x-3 mb-4">
              <FiBarChart className="w-8 h-8 text-blue-600" />
              <div>
                <p className="text-gray-600 text-sm">Revenue</p>
                <p className="text-2xl font-bold">ETB {analytics.orders?.totalRevenue?.toFixed(2) || 0}</p>
              </div>
            </div>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span>Orders:</span>
                <span className="font-medium">{analytics.orders?.total || 0}</span>
              </div>
              <div className="flex justify-between">
                <span>Completed:</span>
                <span className="font-medium">{analytics.orders?.completed || 0}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminHome;

