// ============================================
// SIDEBAR COMPONENT (client/src/components/Sidebar.jsx)
// ============================================

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Sidebar = ({ isOpen, onClose }) => {
  const { user } = useAuth();
  const location = useLocation();

  const isAdmin = user?.role === 'Admin';
  const isFinanceManager = user?.role === 'Finance Manager';
  const isProjectManager = user?.role === 'Project Manager';

  const isActive = (path) => location.pathname === path;

  const menuItems = [
    {
      category: 'MAIN',
      items: [
        { label: 'Dashboard', icon: '📊', path: '/dashboard', show: true },
        { label: 'Projects', icon: '🏗️', path: '/projects', show: true },
      ],
    },
    {
      category: 'FINANCE',
      items: [
        { label: 'Invoices', icon: '💰', path: '/finance', show: isFinanceManager || isAdmin },
        { label: 'Financial Dashboard', icon: '📈', path: '/finance/dashboard', show: isFinanceManager || isAdmin },
        { label: 'Journal Entries', icon: '📝', path: '/finance/journal-entries', show: isFinanceManager || isAdmin },
      ],
    },
    {
      category: 'PROCUREMENT',
      items: [
        { label: 'Vendors', icon: '🚚', path: '/vendors', show: isFinanceManager || isAdmin },
        { label: 'Customers', icon: '👥', path: '/customers', show: isFinanceManager || isAdmin },
      ],
    },
    {
      category: 'ADMINISTRATION',
      items: [
        { label: 'User Management', icon: '👤', path: '/admin/users', show: isAdmin },
      ],
    },
  ];

  const NavLink = ({ item }) => (
    <Link
      to={item.path}
      onClick={onClose}
      className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
        isActive(item.path)
          ? 'bg-blue-600 text-white shadow-md'
          : 'text-gray-300 hover:bg-gray-700'
      }`}
    >
      <span className="text-xl">{item.icon}</span>
      <span className="font-medium">{item.label}</span>
    </Link>
  );

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:relative top-16 lg:top-0 left-0 h-[calc(100vh-4rem)] lg:h-screen w-64 bg-gray-900 text-white transform transition-transform duration-300 z-30 ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        } overflow-y-auto`}
      >
        {/* User Profile Section */}
        <div className="p-6 border-b border-gray-800">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-xl font-bold">
              {user?.username?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm truncate">{user?.username}</p>
              <p className="text-xs text-gray-400">{user?.role}</p>
            </div>
          </div>
          <div className="text-xs text-gray-500 bg-gray-800 rounded px-2 py-1 text-center">
            {user?.email}
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="p-6 space-y-8">
          {menuItems.map((section, idx) => (
            <div key={idx}>
              {/* Check if section has any visible items */}
              {section.items.some(item => item.show) && (
                <>
                  <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-4">
                    {section.category}
                  </h3>
                  <div className="space-y-2">
                    {section.items.map((item, itemIdx) => (
                      item.show && <NavLink key={itemIdx} item={item} />
                    ))}
                  </div>
                </>
              )}
            </div>
          ))}
        </nav>

        {/* Footer Section */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-800 bg-gray-950">
          <div className="text-xs text-gray-500 text-center">
            <p>Construction ERP v1.0</p>
            <p className="mt-1">© 2024 All Rights Reserved</p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;

// ============================================
// UPDATED NAVBAR COMPONENT (client/src/components/Navbar.jsx)
// ============================================

import React, { useState } from 'react';
import { Link, useNavigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Sidebar from './Sidebar';

const Navbar = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      {/* Top Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 h-16 bg-gray-900 text-white shadow-lg z-40 flex items-center justify-between px-4">
        {/* Left side */}
        <div className="flex items-center space-x-4">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden text-white hover:bg-gray-800 p-2 rounded transition-colors"
            aria-label="Toggle sidebar"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* Logo/Brand */}
          <Link
            to="/dashboard"
            className="font-bold text-xl flex items-center space-x-2 hover:opacity-80 transition-opacity"
          >
            <span className="text-2xl">📊</span>
            <span className="hidden sm:inline">Construction ERP</span>
            <span className="sm:hidden">ERP</span>
          </Link>
        </div>

        {/* Right side - User Menu */}
        <div className="flex items-center space-x-4">
          {/* User Info (hidden on mobile) */}
          <div className="hidden md:block text-right">
            <p className="font-semibold text-sm">{user?.username}</p>
            <p className="text-xs text-gray-400">{user?.role}</p>
          </div>

          {/* User Avatar & Dropdown */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold">
              {user?.username?.charAt(0).toUpperCase() || 'U'}
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded font-semibold transition-colors text-sm"
              aria-label="Logout"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Main Layout */}
      <div className="flex pt-16">
        {/* Sidebar */}
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        {/* Main Content */}
        <main className="flex-1 bg-gray-50 min-h-[calc(100vh-4rem)] overflow-auto">
          <div className="p-4 sm:p-6 md:p-8">
            <Outlet />
          </div>
        </main>
      </div>
    </>
  );
};

export default Navbar;

// ============================================
// ALTERNATIVE: VERTICAL SIDEBAR VERSION
// ============================================
// Use this if you prefer a vertical sidebar that's always visible on desktop
// (client/src/components/Sidebar-Vertical.jsx)

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const SidebarVertical = () => {
  const { user } = useAuth();
  const location = useLocation();

  const isAdmin = user?.role === 'Admin';
  const isFinanceManager = user?.role === 'Finance Manager';

  const isActive = (path) => location.pathname === path;

  const menuSections = [
    {
      title: 'Main',
      items: [
        { label: 'Dashboard', icon: '📊', path: '/dashboard' },
        { label: 'Projects', icon: '🏗️', path: '/projects' },
      ],
    },
    {
      title: 'Finance',
      items: [
        { label: 'Invoices', icon: '💰', path: '/finance', show: isFinanceManager || isAdmin },
        { label: 'Financial Dashboard', icon: '📈', path: '/finance/dashboard', show: isFinanceManager || isAdmin },
        { label: 'Journal Entries', icon: '📝', path: '/finance/journal-entries', show: isFinanceManager || isAdmin },
      ],
    },
    {
      title: 'Procurement',
      items: [
        { label: 'Vendors', icon: '🚚', path: '/vendors', show: isFinanceManager || isAdmin },
        { label: 'Customers', icon: '👥', path: '/customers', show: isFinanceManager || isAdmin },
      ],
    },
    {
      title: 'Admin',
      items: [
        { label: 'Users', icon: '👤', path: '/admin/users', show: isAdmin },
      ],
    },
  ];

  return (
    <aside className="w-64 bg-gray-900 text-white h-screen overflow-y-auto fixed left-0 top-0 pt-20">
      {/* User Profile */}
      <div className="p-6 border-b border-gray-800">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-xl font-bold">
            {user?.username?.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="font-semibold text-sm">{user?.username}</p>
            <p className="text-xs text-gray-400">{user?.role}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="p-6">
        {menuSections.map((section, idx) => (
          <div key={idx} className="mb-8">
            <h3 className="text-xs font-bold text-gray-500 uppercase mb-3 px-2">
              {section.title}
            </h3>
            <div className="space-y-2">
              {section.items.map((item) => (
                (!item.show && item.show !== undefined) ? null : (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center space-x-3 px-4 py-2 rounded transition-colors ${
                      isActive(item.path)
                        ? 'bg-blue-600 text-white'
                        : 'text-gray-300 hover:bg-gray-800'
                    }`}
                  >
                    <span>{item.icon}</span>
                    <span className="font-medium">{item.label}</span>
                  </Link>
                )
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-800 bg-gray-950">
        <p className="text-xs text-gray-500 text-center">ERP System v1.0</p>
      </div>
    </aside>
  );
};

export default SidebarVertical;

// ============================================
// UPDATED APP.JSX WITH SIDEBAR
// ============================================
// Update your App.jsx to use the new Navbar with Sidebar

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from 'react-query';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Finance from './pages/Finance';
import Projects from './pages/Projects';
import UserManagement from './pages/UserManagement';
import FinancialDashboard from './pages/FinancialDashboard';
import Vendors from './pages/Vendors';
import Customers from './pages/Customers';
import JournalEntries from './pages/JournalEntries';
import PrivateRoute from './components/PrivateRoute';
import Navbar from './components/Navbar';
import AuthProvider from './context/AuthContext';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />
            
            <Route element={<PrivateRoute />}>
              <Route element={<Navbar />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/finance" element={<Finance />} />
                <Route path="/finance/dashboard" element={<FinancialDashboard />} />
                <Route path="/finance/journal-entries" element={<JournalEntries />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/vendors" element={<Vendors />} />
                <Route path="/customers" element={<Customers />} />
                <Route path="/admin/users" element={<UserManagement />} />
              </Route>
            </Route>

            <Route path="/" element={<Navigate to="/dashboard" />} />
            <Route path="*" element={<Navigate to="/dashboard" />} />
          </Routes>
        </Router>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;