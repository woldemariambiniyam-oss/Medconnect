/**
 * Patient Dashboard
 */

import { Routes, Route } from 'react-router-dom';
import Layout from '../../components/Layout';
import PatientHome from './PatientHome';
import FindDoctors from './FindDoctors';
import Appointments from './Appointments';
import Prescriptions from './Prescriptions';
import Pharmacies from './Pharmacies';
import Orders from './Orders';
import Profile from './Profile';

const PatientDashboard = () => {
  return (
    <Layout>
      <Routes>
        <Route path="dashboard" element={<PatientHome />} />
        <Route path="doctors" element={<FindDoctors />} />
        <Route path="appointments" element={<Appointments />} />
        <Route path="prescriptions" element={<Prescriptions />} />
        <Route path="pharmacies" element={<Pharmacies />} />
        <Route path="orders" element={<Orders />} />
        <Route path="profile" element={<Profile />} />
      </Routes>
    </Layout>
  );
};

export default PatientDashboard;

