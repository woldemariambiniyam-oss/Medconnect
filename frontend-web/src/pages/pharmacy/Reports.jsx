/**
 * Pharmacy Reports Page
 */

import { useState, useEffect } from 'react';
import { pharmacyAPI } from '../../services/api';
import toast from 'react-hot-toast';
import { FiBarChart, FiPackage } from 'react-icons/fi';

const Reports = () => {
  const [salesReport, setSalesReport] = useState(null);
  const [inventoryReport, setInventoryReport] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    setLoading(true);
    try {
      const [sales, inventory] = await Promise.all([
        pharmacyAPI.getSalesReport(),
        pharmacyAPI.getInventoryReport()
      ]);
      setSalesReport(sales.data.data);
      setInventoryReport(inventory.data.data);
    } catch (error) {
      toast.error('Failed to load reports');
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
        <h1 className="text-3xl font-bold text-gray-900">Reports</h1>
        <p className="text-gray-600 mt-2">View sales and inventory reports</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {salesReport && (
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center space-x-3 mb-4">
              <FiBarChart className="w-6 h-6 text-primary-600" />
              <h2 className="text-xl font-semibold">Sales Report</h2>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Total Sales:</span>
                <span className="font-semibold">ETB {salesReport.totalSales?.toFixed(2) || 0}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Orders:</span>
                <span className="font-semibold">{salesReport.orderCount || 0}</span>
              </div>
            </div>
          </div>
        )}

        {inventoryReport && (
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center space-x-3 mb-4">
              <FiPackage className="w-6 h-6 text-primary-600" />
              <h2 className="text-xl font-semibold">Inventory Report</h2>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Total Items:</span>
                <span className="font-semibold">{inventoryReport.totalItems || 0}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Low Stock:</span>
                <span className="font-semibold text-yellow-600">{inventoryReport.lowStockCount || 0}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Out of Stock:</span>
                <span className="font-semibold text-red-600">{inventoryReport.outOfStockCount || 0}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Reports;

