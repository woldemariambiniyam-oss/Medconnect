/**
 * Layout Component
 * Common layout wrapper with sidebar and header
 */

import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  FiHome, FiUser, FiLogOut, FiMenu, FiX,
  FiCalendar, FiFileText, FiShoppingCart, FiSettings,
  FiUsers, FiBarChart, FiPackage, FiCreditCard
} from 'react-icons/fi';

const Layout = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Navigation items based on role
  const getNavItems = () => {
    switch (user?.role) {
      case 'patient':
        return [
          { path: '/patient/dashboard', icon: FiHome, label: 'Dashboard' },
          { path: '/patient/doctors', icon: FiUser, label: 'Find Doctors' },
          { path: '/patient/appointments', icon: FiCalendar, label: 'Appointments' },
          { path: '/patient/prescriptions', icon: FiFileText, label: 'Prescriptions' },
          { path: '/patient/pharmacies', icon: FiPackage, label: 'Pharmacies' },
          { path: '/patient/orders', icon: FiShoppingCart, label: 'Orders' },
          { path: '/patient/profile', icon: FiSettings, label: 'Profile' }
        ];
      case 'doctor':
        return [
          { path: '/doctor/dashboard', icon: FiHome, label: 'Dashboard' },
          { path: '/doctor/appointments', icon: FiCalendar, label: 'Appointments' },
          { path: '/doctor/prescriptions', icon: FiFileText, label: 'Prescriptions' },
          { path: '/doctor/patients', icon: FiUsers, label: 'Patients' },
          { path: '/doctor/profile', icon: FiSettings, label: 'Profile' }
        ];
      case 'pharmacy':
        return [
          { path: '/pharmacy/dashboard', icon: FiHome, label: 'Dashboard' },
          { path: '/pharmacy/inventory', icon: FiPackage, label: 'Inventory' },
          { path: '/pharmacy/orders', icon: FiShoppingCart, label: 'Orders' },
          { path: '/pharmacy/reports', icon: FiBarChart, label: 'Reports' },
          { path: '/pharmacy/profile', icon: FiSettings, label: 'Profile' }
        ];
      case 'efda':
        return [
          { path: '/efda/dashboard', icon: FiHome, label: 'Dashboard' },
          { path: '/efda/doctors', icon: FiUser, label: 'Doctors' },
          { path: '/efda/pharmacies', icon: FiPackage, label: 'Pharmacies' },
          { path: '/efda/compliance', icon: FiBarChart, label: 'Compliance' }
        ];
      case 'admin':
        return [
          { path: '/admin/dashboard', icon: FiHome, label: 'Dashboard' },
          { path: '/admin/users', icon: FiUsers, label: 'Users' },
          { path: '/admin/analytics', icon: FiBarChart, label: 'Analytics' },
          { path: '/admin/logs', icon: FiFileText, label: 'Logs' },
          { path: '/admin/settings', icon: FiSettings, label: 'Settings' }
        ];
      default:
        return [];
    }
  };

  const navItems = getNavItems();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-4 border-b">
            <h1 className="text-xl font-bold text-primary-600">MedConnect</h1>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-gray-600 hover:text-gray-900"
            >
              <FiX className="w-6 h-6" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto p-4">
            <ul className="space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      onClick={() => setSidebarOpen(false)}
                      className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                        isActive
                          ? 'bg-primary-100 text-primary-700 font-medium'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="p-4 border-t">
            <div className="flex items-center space-x-3 mb-4 px-4">
              <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center text-white font-semibold">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{user?.name}</p>
                <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center space-x-3 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition"
            >
              <FiLogOut className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Header */}
        <header className="bg-white shadow-sm sticky top-0 z-30">
          <div className="flex items-center justify-between px-4 py-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-gray-600 hover:text-gray-900"
            >
              <FiMenu className="w-6 h-6" />
            </button>
            <h2 className="text-xl font-semibold text-gray-800 capitalize">
              {location.pathname.split('/').pop() || 'Dashboard'}
            </h2>
            <div className="w-10"></div>
          </div>
        </header>

        {/* Page content */}
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
};

export default Layout;

