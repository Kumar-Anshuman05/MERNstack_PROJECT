// Checkout Page
// Shows order summary and handles dummy payment

import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, CreditCard, ShieldCheck } from 'lucide-react';
import api from '../api';

export default function Checkout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const bookingData = location.state;

  if (!bookingData) {
    return <div className="text-center mt-20 text-gray-400">No booking data found. Please select seats first.</div>;
  }

  const handlePayNow = async () => {
    setLoading(true);
    setError('');
    
    // Simulate Razorpay delay
    setTimeout(async () => {
      console.log('--- DUMMY RAZORPAY PAYMENT SUCCESSFUL ---');
      console.log(`Amount paid: ₹${bookingData.totalPrice}`);
      console.log('-----------------------------------------');

      try {
        const payload = {
          movieId: bookingData.movieId,
          showDate: bookingData.showDate,
          showTime: bookingData.showTime,
          seats: bookingData.seats,
          totalPrice: bookingData.totalPrice,
          paymentId: `pay_dummy_${Math.random().toString(36).substring(7)}`
        };

        await api.post('/bookings/create', payload);
        
        // Show success toast (using simple alert for now per requirements, or we can build a custom toast later)
        alert('Booking Confirmed! You are being redirected to your dashboard.');
        navigate('/dashboard');

      } catch (err) {
        setError(err.response?.data?.message || 'Failed to create booking. Please try again.');
        setLoading(false);
      }
    }, 1500);
  };

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-indigo-400 hover:text-indigo-300 mb-6 transition-colors">
        <ArrowLeft size={20} /> Back
      </button>

      <div className="bg-gray-800 rounded-2xl shadow-xl border border-gray-700 overflow-hidden">
        <div className="bg-gray-900/50 p-6 border-b border-gray-700 flex items-center gap-3">
          <CreditCard className="text-indigo-400" size={28} />
          <h2 className="text-2xl font-bold text-white">Checkout</h2>
        </div>

        <div className="p-8">
          <div className="flex flex-col md:flex-row gap-8 mb-8">
            <img src={bookingData.posterUrl} alt={bookingData.movieTitle} className="w-32 h-48 object-cover rounded-lg shadow-md" />
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-white mb-4">{bookingData.movieTitle}</h3>
              <div className="space-y-2 text-gray-300">
                <p><span className="text-gray-500 w-24 inline-block">Date:</span> {new Date(bookingData.showDate).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
                <p><span className="text-gray-500 w-24 inline-block">Time:</span> {bookingData.showTime}</p>
                <p><span className="text-gray-500 w-24 inline-block">Seats:</span> {bookingData.seats.join(', ')} ({bookingData.seats.length} total)</p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-6 mb-8">
            <div className="flex justify-between items-center text-xl font-bold">
              <span className="text-gray-300">Total Amount</span>
              <span className="text-indigo-400 text-3xl">₹{bookingData.totalPrice}</span>
            </div>
          </div>

          {error && <div className="bg-red-500/20 text-red-400 p-4 rounded-lg mb-6 border border-red-500/50">{error}</div>}

          <button
            onClick={handlePayNow}
            disabled={loading}
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white text-lg font-bold rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/30 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? <div className="spinner"></div> : (
              <>
                <ShieldCheck size={24} />
                Pay ₹{bookingData.totalPrice} Now
              </>
            )}
          </button>
          <p className="text-center text-gray-500 text-xs mt-4">Safe and secure dummy payment via Razorpay integration.</p>
        </div>
      </div>
    </div>
  );
}
