/**
 * EFDA Dashboard
 */

import { Routes, Route } from 'react-router-dom';
import Layout from '../../components/Layout';
import EFDAHome from './EFDAHome';

const EFDADashboard = () => {
  return (
    <Layout>
      <Routes>
        <Route path="dashboard" element={<EFDAHome />} />
      </Routes>
    </Layout>
  );
};

export default EFDADashboard;

