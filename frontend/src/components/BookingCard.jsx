// Booking Card Component
// Displays an individual booking record in the dashboard

import React from 'react';
import { Calendar, Clock, Users, IndianRupee } from 'lucide-react';

export default function BookingCard({ booking, onCancel }) {
  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'cancelled': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
    }
  };

  const isFuture = new Date(`${booking.showDate}T${booking.showTime}`) > new Date();
  const canCancel = booking.status === 'confirmed' && isFuture;

  return (
    <div className="bg-gray-800 rounded-xl p-5 border border-gray-700 flex flex-col md:flex-row gap-6 items-start md:items-center justify-between shadow-lg">
      <div className="flex gap-4 items-center">
        {booking.movieId?.posterUrl && (
          <img src={booking.movieId.posterUrl} alt={booking.movieId.title} className="w-16 h-24 object-cover rounded-md shadow-md" />
        )}
        <div>
          <h3 className="text-xl font-bold text-white mb-2">{booking.movieId?.title || 'Unknown Movie'}</h3>
          <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-gray-400">
            <div className="flex items-center gap-2"><Calendar size={14} /> {booking.showDate}</div>
            <div className="flex items-center gap-2"><Clock size={14} /> {booking.showTime}</div>
            <div className="flex items-center gap-2"><Users size={14} /> {booking.seats.length} Seats: {booking.seats.join(', ')}</div>
            <div className="flex items-center gap-2 text-indigo-400"><IndianRupee size={14} /> {booking.totalPrice}</div>
          </div>
        </div>
      </div>
      
      <div className="flex flex-col items-end gap-3 w-full md:w-auto mt-4 md:mt-0">
        <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border ${getStatusColor(booking.status)}`}>
          {booking.status}
        </span>
        {canCancel && (
          <button 
            onClick={() => onCancel(booking._id)}
            className="text-sm text-red-400 hover:text-red-300 underline decoration-red-400/30 underline-offset-4 transition-all"
          >
            Cancel Booking
          </button>
        )}
      </div>
    </div>
  );
}
