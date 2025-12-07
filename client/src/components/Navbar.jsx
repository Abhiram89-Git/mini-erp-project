import React, { useState } from 'react';
import { Link, useNavigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isAdmin = user?.role === 'Admin';
  const isFinanceManager = user?.role === 'Finance Manager';

  return (
    <>
      <nav className="bg-gray-900 text-white shadow-lg">
        <div className="max-w-full px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-white hover:bg-gray-800 p-2 rounded"
            >
              ☰
            </button>
            <Link to="/dashboard" className="font-bold text-xl flex items-center">
              <span className="mr-2">📊</span> Construction ERP
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            <div className="text-sm">
              <p className="font-semibold">{user?.username}</p>
              <p className="text-gray-400">{user?.role}</p>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded transition"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`${
            sidebarOpen ? 'w-64' : 'w-0'
          } bg-gray-800 text-white transition-all duration-300 overflow-hidden`}
        >
          <div className="p-6 space-y-6">
            {/* Main Navigation */}
            <div>
              <h3 className="text-gray-400 text-xs font-semibold mb-3 uppercase">Main</h3>
              <nav className="space-y-2">
                <Link
                  to="/dashboard"
                  className="block px-4 py-2 rounded hover:bg-gray-700 transition"
                >
                  📈 Dashboard
                </Link>
                <Link
                  to="/projects"
                  className="block px-4 py-2 rounded hover:bg-gray-700 transition"
                >
                  🏗️ Projects
                </Link>
              </nav>
            </div>

            {/* Finance Module */}
            {(isFinanceManager || isAdmin) && (
              <div>
                <h3 className="text-gray-400 text-xs font-semibold mb-3 uppercase">Finance</h3>
                <nav className="space-y-2">
                  <Link
                    to="/finance"
                    className="block px-4 py-2 rounded hover:bg-gray-700 transition"
                  >
                    💰 Invoices
                  </Link>
                  <Link
                    to="/finance/dashboard"
                    className="block px-4 py-2 rounded hover:bg-gray-700 transition"
                  >
                    📊 Financial Dashboard
                  </Link>
                  <Link
                    to="/finance/journal-entries"
                    className="block px-4 py-2 rounded hover:bg-gray-700 transition"
                  >
                    📝 Journal Entries
                  </Link>
                </nav>
              </div>
            )}

            {/* Procurement */}
            {(isFinanceManager || isAdmin) && (
              <div>
                <h3 className="text-gray-400 text-xs font-semibold mb-3 uppercase">Procurement</h3>
                <nav className="space-y-2">
                  <Link
                    to="/vendors"
                    className="block px-4 py-2 rounded hover:bg-gray-700 transition"
                  >
                    🚚 Vendors
                  </Link>
                  <Link
                    to="/customers"
                    className="block px-4 py-2 rounded hover:bg-gray-700 transition"
                  >
                    👥 Customers
                  </Link>
                </nav>
              </div>
            )}

            {/* Admin */}
            {isAdmin && (
              <div>
                <h3 className="text-gray-400 text-xs font-semibold mb-3 uppercase">Admin</h3>
                <nav className="space-y-2">
                  <Link
                    to="/admin/users"
                    className="block px-4 py-2 rounded hover:bg-gray-700 transition"
                  >
                    👤 User Management
                  </Link>
                </nav>
              </div>
            )}
          </div>
        </aside>

        {/* Main Content */}
        <main className={`${sidebarOpen ? 'flex-1' : 'w-full'} bg-gray-50 overflow-auto`}>
          <div className="p-6">
            <Outlet />
          </div>
        </main>
      </div>
    </>
  );
};

export default Navbar;