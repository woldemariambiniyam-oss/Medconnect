/**
 * Patient Prescriptions Page
 */

import { useState, useEffect } from 'react';
import { patientAPI } from '../../services/api';
import toast from 'react-hot-toast';
import { format } from 'date-fns';
import { FiFileText, FiUser } from 'react-icons/fi';

const Prescriptions = () => {
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadPrescriptions();
  }, []);

  const loadPrescriptions = async () => {
    setLoading(true);
    try {
      const response = await patientAPI.getPrescriptions();
      setPrescriptions(response.data.data || []);
    } catch (error) {
      toast.error('Failed to load prescriptions');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">My Prescriptions</h1>
        <p className="text-gray-600 mt-2">View your digital prescriptions</p>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
        </div>
      ) : prescriptions.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <FiFileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">No prescriptions found</p>
        </div>
      ) : (
        <div className="space-y-4">
          {prescriptions.map((prescription) => (
            <div key={prescription.id} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center space-x-2">
                    <FiUser className="w-5 h-5 text-gray-600" />
                    <h3 className="font-semibold text-gray-900">
                      Dr. {prescription.doctor?.name || 'Doctor'}
                    </h3>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">
                    {format(new Date(prescription.dateIssued), 'MMM dd, yyyy')}
                  </p>
                </div>
              </div>
              <div className="border-t pt-4">
                <h4 className="font-medium text-gray-900 mb-2">Diagnosis</h4>
                <p className="text-gray-700">{prescription.diagnosis}</p>
              </div>
              {prescription.medicines && prescription.medicines.length > 0 && (
                <div className="border-t pt-4 mt-4">
                  <h4 className="font-medium text-gray-900 mb-2">Medicines</h4>
                  <ul className="list-disc list-inside space-y-1">
                    {prescription.medicines.map((med, idx) => (
                      <li key={idx} className="text-gray-700">
                        {med.name} - {med.dosage} {med.frequency && `(${med.frequency})`}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {prescription.instructions && (
                <div className="border-t pt-4 mt-4">
                  <h4 className="font-medium text-gray-900 mb-2">Instructions</h4>
                  <p className="text-gray-700">{prescription.instructions}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Prescriptions;

