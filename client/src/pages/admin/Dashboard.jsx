import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function AdminDashboard() {
  const [adminData, setAdminData] = useState(null);
  const [stats, setStats] = useState({
    totalProyek: 0,
    proyekAktif: 0,
    totalPembayaran: 0,
    pembayaranPending: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/admin/login');
      return;
    }

    const fetchData = async () => {
      try {
        // Set up axios headers
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

        // Fetch admin profile
        const profileResponse = await axios.get('http://localhost:5000/api/admin/profile');
        setAdminData(profileResponse.data);

        // Fetch projects
        const proyekResponse = await axios.get('http://localhost:5000/api/proyek');
        const proyek = proyekResponse.data;

        // Calculate stats
        setStats({
          totalProyek: proyek.length,
          proyekAktif: proyek.filter(p => p.status === 'aktif').length,
          totalPembayaran: proyek.reduce((acc, p) => 
            acc + p.Pembayaran.reduce((sum, payment) => sum + payment.jumlah, 0), 0
          ),
          pembayaranPending: proyek.reduce((acc, p) => 
            acc + p.Pembayaran.filter(payment => payment.status === 'pending').length, 0
          )
        });

        setLoading(false);
      } catch (error) {
        setError(error.response?.data?.message || 'Failed to fetch data');
        setLoading(false);
        if (error.response?.status === 401) {
          localStorage.removeItem('token');
          navigate('/admin/login');
        }
      }
    };

    fetchData();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('adminData');
    navigate('/admin/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        Loading...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        Error: {error}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Navigation */}
      <nav className="bg-gray-800 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-white text-xl font-bold">
                Admin Dashboard
              </h1>
            </div>
            <div className="flex items-center">
              <span className="text-white mr-4">
                Welcome, {adminData?.username}
              </span>
              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-gray-800 p-6 rounded-lg shadow">
            <h3 className="text-gray-400 text-sm font-medium">Total Proyek</h3>
            <p className="text-white text-2xl font-bold mt-2">{stats.totalProyek}</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg shadow">
            <h3 className="text-gray-400 text-sm font-medium">Proyek Aktif</h3>
            <p className="text-white text-2xl font-bold mt-2">{stats.proyekAktif}</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg shadow">
            <h3 className="text-gray-400 text-sm font-medium">Total Pembayaran</h3>
            <p className="text-white text-2xl font-bold mt-2">
              Rp {stats.totalPembayaran.toLocaleString()}
            </p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg shadow">
            <h3 className="text-gray-400 text-sm font-medium">Pembayaran Pending</h3>
            <p className="text-white text-2xl font-bold mt-2">{stats.pembayaranPending}</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-gray-800 rounded-lg shadow p-6">
          <h2 className="text-white text-xl font-bold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <button
              onClick={() => navigate('/admin/proyek/new')}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
            >
              New Project
            </button>
            <button
              onClick={() => navigate('/admin/pembayaran')}
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
            >
              Manage Payments
            </button>
            <button
              onClick={() => navigate('/admin/layanan')}
              className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded"
            >
              Manage Services
            </button>
            <button
              onClick={() => navigate('/admin/settings')}
              className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded"
            >
              Settings
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}