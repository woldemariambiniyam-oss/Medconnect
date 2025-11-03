/**
 * Pharmacy Dashboard
 */

import { Routes, Route } from 'react-router-dom';
import Layout from '../../components/Layout';
import PharmacyHome from './PharmacyHome';
import Inventory from './Inventory';
import Orders from './Orders';
import Reports from './Reports';

const PharmacyDashboard = () => {
  return (
    <Layout>
      <Routes>
        <Route path="dashboard" element={<PharmacyHome />} />
        <Route path="inventory" element={<Inventory />} />
        <Route path="orders" element={<Orders />} />
        <Route path="reports" element={<Reports />} />
      </Routes>
    </Layout>
  );
};

export default PharmacyDashboard;

