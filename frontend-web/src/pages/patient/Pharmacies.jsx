/**
 * Patient Pharmacies Page
 */

import { useState, useEffect } from 'react';
import { patientAPI } from '../../services/api';
import toast from 'react-hot-toast';
import { FiSearch, FiPackage, FiMapPin } from 'react-icons/fi';

const Pharmacies = () => {
  const [pharmacies, setPharmacies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadPharmacies();
  }, []);

  const loadPharmacies = async () => {
    setLoading(true);
    try {
      const response = await patientAPI.searchPharmacies({ name: searchTerm });
      setPharmacies(response.data.data || []);
    } catch (error) {
      toast.error('Failed to load pharmacies');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    loadPharmacies();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Find Pharmacies</h1>
        <p className="text-gray-600 mt-2">Search for pharmacies near you</p>
      </div>

      <form onSubmit={handleSearch} className="bg-white rounded-lg shadow p-6">
        <div className="flex gap-4">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search pharmacies..."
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

      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
        </div>
      ) : pharmacies.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <p className="text-gray-600">No pharmacies found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pharmacies.map((pharmacy) => (
            <div key={pharmacy.id} className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
              <h3 className="font-semibold text-gray-900 text-lg mb-2">{pharmacy.name}</h3>
              <div className="flex items-start space-x-2 text-gray-600 mb-4">
                <FiMapPin className="w-5 h-5 mt-0.5" />
                <p className="text-sm">{pharmacy.address}</p>
              </div>
              {pharmacy.user?.phone && (
                <p className="text-sm text-gray-600 mb-2">Phone: {pharmacy.user.phone}</p>
              )}
              {pharmacy.verifiedByEfda && (
                <span className="inline-block px-2 py-1 text-xs bg-green-100 text-green-800 rounded">
                  Verified
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Pharmacies;

