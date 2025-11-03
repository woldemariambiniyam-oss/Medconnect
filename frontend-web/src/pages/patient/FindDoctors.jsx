/**
 * Find Doctors Page
 */

import { useState, useEffect } from 'react';
import { patientAPI } from '../../services/api';
import toast from 'react-hot-toast';
import { FiSearch, FiUser, FiMail, FiPhone } from 'react-icons/fi';

const FindDoctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadDoctors();
  }, []);

  const loadDoctors = async () => {
    setLoading(true);
    try {
      const response = await patientAPI.searchDoctors({ name: searchTerm });
      setDoctors(response.data.data || []);
    } catch (error) {
      toast.error('Failed to load doctors');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    loadDoctors();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Find Doctors</h1>
        <p className="text-gray-600 mt-2">Search for doctors by name or specialty</p>
      </div>

      {/* Search Form */}
      <form onSubmit={handleSearch} className="bg-white rounded-lg shadow p-6">
        <div className="flex gap-4">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by name or specialty..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
          />
          <button
            type="submit"
            className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition flex items-center gap-2"
          >
            <FiSearch className="w-5 h-5" />
            Search
          </button>
        </div>
      </form>

      {/* Doctors List */}
      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
        </div>
      ) : doctors.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <p className="text-gray-600">No doctors found. Try a different search.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {doctors.map((doctor) => (
            <div key={doctor.id} className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
              <div className="flex items-start space-x-4">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
                  <FiUser className="w-8 h-8 text-primary-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{doctor.user?.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">{doctor.specialty}</p>
                  {doctor.user?.email && (
                    <div className="flex items-center space-x-2 mt-2 text-sm text-gray-600">
                      <FiMail className="w-4 h-4" />
                      <span>{doctor.user.email}</span>
                    </div>
                  )}
                  {doctor.user?.phone && (
                    <div className="flex items-center space-x-2 mt-1 text-sm text-gray-600">
                      <FiPhone className="w-4 h-4" />
                      <span>{doctor.user.phone}</span>
                    </div>
                  )}
                  {doctor.verifiedByEfda && (
                    <span className="inline-block mt-2 px-2 py-1 text-xs bg-green-100 text-green-800 rounded">
                      Verified
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FindDoctors;

