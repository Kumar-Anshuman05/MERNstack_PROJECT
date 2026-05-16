// Signup Page
// Registers a new user

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';

export default function Signup() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', phone: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await api.post('/auth/signup', formData);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-16 bg-gray-800 p-8 rounded-2xl shadow-xl border border-gray-700">
      <h2 className="text-3xl font-bold mb-6 text-center text-white">Create Account</h2>
      {error && <div className="bg-red-500/20 text-red-400 p-3 rounded mb-4 border border-red-500/50 text-sm">{error}</div>}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label className="block text-gray-400 mb-1 text-sm">Name</label>
          <input 
            type="text" name="name" required
            className="w-full bg-gray-900 border border-gray-700 rounded p-2 text-white focus:outline-none focus:border-indigo-500 transition-colors"
            value={formData.name} onChange={handleChange}
          />
        </div>
        <div>
          <label className="block text-gray-400 mb-1 text-sm">Email</label>
          <input 
            type="email" name="email" required
            className="w-full bg-gray-900 border border-gray-700 rounded p-2 text-white focus:outline-none focus:border-indigo-500 transition-colors"
            value={formData.email} onChange={handleChange}
          />
        </div>
        <div>
          <label className="block text-gray-400 mb-1 text-sm">Phone (optional)</label>
          <input 
            type="tel" name="phone"
            className="w-full bg-gray-900 border border-gray-700 rounded p-2 text-white focus:outline-none focus:border-indigo-500 transition-colors"
            value={formData.phone} onChange={handleChange}
          />
        </div>
        <div>
          <label className="block text-gray-400 mb-1 text-sm">Password</label>
          <input 
            type="password" name="password" required
            className="w-full bg-gray-900 border border-gray-700 rounded p-2 text-white focus:outline-none focus:border-indigo-500 transition-colors"
            value={formData.password} onChange={handleChange}
          />
        </div>
        <button 
          type="submit" 
          disabled={loading}
          className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded transition-colors flex justify-center"
        >
          {loading ? <div className="spinner"></div> : 'Sign Up'}
        </button>
      </form>
      <p className="mt-6 text-center text-gray-400 text-sm">
        Already have an account? <Link to="/login" className="text-indigo-400 hover:text-indigo-300">Login</Link>
      </p>
    </div>
  );
}
