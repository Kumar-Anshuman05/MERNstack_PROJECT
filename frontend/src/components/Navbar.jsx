// Navbar Component
// Top navigation bar with auth state and links

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Film, User, LogOut } from 'lucide-react';

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="bg-gray-800 border-b border-gray-700 py-4 shadow-md">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-indigo-500 hover:text-indigo-400 transition-colors">
          <Film size={28} />
          <span>CineBook</span>
        </Link>

        <div className="flex items-center gap-6">
          {token && user ? (
            <>
              <span className="hidden sm:inline text-gray-300">Welcome, {user.name}</span>
              <Link to="/dashboard" className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
                <User size={20} />
                <span>Dashboard</span>
              </Link>
              <button onClick={handleLogout} className="flex items-center gap-2 text-red-400 hover:text-red-300 transition-colors">
                <LogOut size={20} />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-gray-300 hover:text-white transition-colors">Login</Link>
              <Link to="/signup" className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md transition-colors">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
