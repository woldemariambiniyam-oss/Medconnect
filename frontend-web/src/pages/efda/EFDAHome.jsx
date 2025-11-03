/**
 * EFDA Home Dashboard
 */

import { useState, useEffect } from 'react';
import { efdaAPI } from '../../services/api';
import toast from 'react-hot-toast';
import { FiUser, FiPackage, FiCheck } from 'react-icons/fi';

const EFDAHome = () => {
  const [pendingDoctors, setPendingDoctors] = useState([]);
  const [pendingPharmacies, setPendingPharmacies] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadPending();
  }, []);

  const loadPending = async () => {
    setLoading(true);
    try {
      const [doctors, pharmacies] = await Promise.all([
        efdaAPI.getPendingDoctors(),
        efdaAPI.getPendingPharmacies()
      ]);
      setPendingDoctors(doctors.data.data || []);
      setPendingPharmacies(pharmacies.data.data || []);
    } catch (error) {
      toast.error('Failed to load pending verifications');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyDoctor = async (id) => {
    try {
      await efdaAPI.verifyDoctor(id);
      toast.success('Doctor verified successfully');
      loadPending();
    } catch (error) {
      toast.error('Failed to verify doctor');
    }
  };

  const handleVerifyPharmacy = async (id) => {
    try {
      await efdaAPI.verifyPharmacy(id);
      toast.success('Pharmacy verified successfully');
      loadPending();
    } catch (error) {
      toast.error('Failed to verify pharmacy');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">EFDA Dashboard</h1>
        <p className="text-gray-600 mt-2">Verify doctors and pharmacies</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3 mb-4">
            <FiUser className="w-6 h-6 text-primary-600" />
            <h2 className="text-xl font-semibold">Pending Doctors ({pendingDoctors.length})</h2>
          </div>
          <div className="space-y-4">
            {pendingDoctors.map((doctor) => (
              <div key={doctor.id} className="border-b pb-4">
                <p className="font-medium">{doctor.user?.name}</p>
                <p className="text-sm text-gray-600">{doctor.specialty}</p>
                <button
                  onClick={() => handleVerifyDoctor(doctor.id)}
                  className="mt-2 bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700 transition flex items-center gap-2"
                >
                  <FiCheck className="w-4 h-4" />
                  Verify
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3 mb-4">
            <FiPackage className="w-6 h-6 text-primary-600" />
            <h2 className="text-xl font-semibold">Pending Pharmacies ({pendingPharmacies.length})</h2>
          </div>
          <div className="space-y-4">
            {pendingPharmacies.map((pharmacy) => (
              <div key={pharmacy.id} className="border-b pb-4">
                <p className="font-medium">{pharmacy.name}</p>
                <p className="text-sm text-gray-600">{pharmacy.address}</p>
                <button
                  onClick={() => handleVerifyPharmacy(pharmacy.id)}
                  className="mt-2 bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700 transition flex items-center gap-2"
                >
                  <FiCheck className="w-4 h-4" />
                  Verify
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EFDAHome;

