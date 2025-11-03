/**
 * Pharmacy Home Dashboard
 */

import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { pharmacyAPI } from '../../services/api';
import toast from 'react-hot-toast';
import { FiPackage, FiShoppingCart } from 'react-icons/fi';

const PharmacyHome = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    inventory: 0,
    orders: 0
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const [inventory, orders] = await Promise.all([
        pharmacyAPI.getInventory(),
        pharmacyAPI.getOrders()
      ]);
      setStats({
        inventory: inventory.data.count || 0,
        orders: orders.data.count || 0
      });
    } catch (error) {
      toast.error('Failed to load statistics');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Welcome, {user?.name}!</h1>
        <p className="text-gray-600 mt-2">Manage your pharmacy inventory and orders</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Inventory Items</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.inventory}</p>
            </div>
            <FiPackage className="w-12 h-12 text-primary-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Orders</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.orders}</p>
            </div>
            <FiShoppingCart className="w-12 h-12 text-green-600" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PharmacyHome;

