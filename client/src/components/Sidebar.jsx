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
