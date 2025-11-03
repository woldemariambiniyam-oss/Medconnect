/**
 * Doctor Dashboard
 */

import { Routes, Route } from 'react-router-dom';
import Layout from '../../components/Layout';
import DoctorHome from './DoctorHome';
import Appointments from './Appointments';
import Prescriptions from './Prescriptions';
import Patients from './Patients';

const DoctorDashboard = () => {
  return (
    <Layout>
      <Routes>
        <Route path="dashboard" element={<DoctorHome />} />
        <Route path="appointments" element={<Appointments />} />
        <Route path="prescriptions" element={<Prescriptions />} />
        <Route path="patients" element={<Patients />} />
      </Routes>
    </Layout>
  );
};

export default DoctorDashboard;

