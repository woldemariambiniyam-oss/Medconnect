/**
 * Admin Dashboard
 */

import { Routes, Route } from 'react-router-dom';
import Layout from '../../components/Layout';
import AdminHome from './AdminHome';

const AdminDashboard = () => {
  return (
    <Layout>
      <Routes>
        <Route path="dashboard" element={<AdminHome />} />
      </Routes>
    </Layout>
  );
};

export default AdminDashboard;

