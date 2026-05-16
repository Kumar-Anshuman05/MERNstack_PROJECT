// Dashboard Page
// Shows user's past and upcoming bookings, and allows cancellation

import React, { useState, useEffect } from 'react';
import { Ticket } from 'lucide-react';
import api from '../api';
import BookingCard from '../components/BookingCard';

export default function Dashboard() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await api.get('/bookings/my-bookings');
      setBookings(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    
    try {
      await api.put(`/bookings/cancel/${bookingId}`);
      // Refresh bookings
      fetchBookings();
      alert('Booking cancelled successfully.');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to cancel booking');
    }
  };

  if (loading) return <div className="flex justify-center mt-20"><div className="spinner"></div></div>;

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <div className="flex items-center gap-3 mb-8">
        <Ticket size={32} className="text-indigo-400" />
        <h1 className="text-3xl font-bold text-white">My Bookings</h1>
      </div>

      {bookings.length === 0 ? (
        <div className="bg-gray-800 rounded-2xl p-12 text-center border border-gray-700">
          <Ticket size={64} className="mx-auto text-gray-600 mb-4 opacity-50" />
          <h3 className="text-xl font-bold text-white mb-2">No Bookings Yet</h3>
          <p className="text-gray-400 mb-6">You haven't booked any movies yet. Let's change that!</p>
          <a href="/" className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-bold transition-colors">
            Browse Movies
          </a>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {bookings.map(booking => (
            <BookingCard key={booking._id} booking={booking} onCancel={handleCancel} />
          ))}
        </div>
      )}
    </div>
  );
}
