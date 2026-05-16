// Seat Picker Page
// Hosts the interactive seat grid and manages selection state

import React, { useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import api from '../api'; // frontend conc
import SeatGrid from '../components/SeatGrid';

const SEAT_PRICE = 150; // Hardcoded price per seat for simplicity
const ROWS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

export default function SeatPicker() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const query = new URLSearchParams(location.search);
  const date = query.get('date');
  const time = query.get('time');

  const [movie, setMovie] = useState(null);
  const [bookedSeats, setBookedSeats] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!date || !time) {
      navigate(-1);
      return;
    }

    const fetchData = async () => {
      try {
        const [movieRes, seatsRes] = await Promise.all([
          api.get(`/movies/${id}`),
          api.get(`/movies/${id}/seats?date=${date}&time=${time}`)
        ]);
        setMovie(movieRes.data);
        setBookedSeats(seatsRes.data.bookedSeats);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id, date, time, navigate]);

  const handleSeatClick = (seatNum) => {
    setSelectedSeats(prev => {
      if (prev.includes(seatNum)) {
        return prev.filter(s => s !== seatNum);
      }
      if (prev.length >= 8) {
        alert('You can only select up to 8 seats');
        return prev;
      }
      return [...prev, seatNum].sort((a, b) => a - b);
    });
  };

  const getRowLabel = (seatNum) => {
    const rowIndex = Math.floor((seatNum - 1) / 10);
    return ROWS[rowIndex];
  };

  const generateSummary = () => {
    if (selectedSeats.length === 0) return 'No seats selected';
    const rowCounts = {};
    selectedSeats.forEach(seat => {
      const row = getRowLabel(seat);
      rowCounts[row] = (rowCounts[row] || 0) + 1;
    });
    const rowStr = Object.entries(rowCounts).map(([row, count]) => `Row ${row} (${count})`).join(', ');
    return `${selectedSeats.length} seats selected · ${rowStr} · ₹${selectedSeats.length * SEAT_PRICE} total`;
  };

  const handleProceed = () => {
    const checkoutData = {
      movieId: movie._id,
      movieTitle: movie.title,
      posterUrl: movie.posterUrl,
      showDate: date,
      showTime: time,
      seats: selectedSeats,
      totalPrice: selectedSeats.length * SEAT_PRICE
    };
    navigate('/checkout', { state: checkoutData });
  };

  if (loading) return <div className="flex justify-center mt-20"><div className="spinner"></div></div>;

  return (
    <div className="animate-fade-in pb-24">
      <div className="flex items-center justify-between mb-6">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-indigo-400 hover:text-indigo-300 transition-colors">
          <ArrowLeft size={20} /> Back
        </button>
        <div className="text-right">
          <h2 className="text-2xl font-bold text-white">{movie?.title}</h2>
          <p className="text-gray-400">{new Date(date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })} at {time}</p>
        </div>
      </div>

      <SeatGrid 
        bookedSeats={bookedSeats} 
        selectedSeats={selectedSeats} 
        onSeatClick={handleSeatClick} 
      />

      {/* Sticky Bottom Bar */}
      <div className={`fixed bottom-0 left-0 right-0 bg-gray-900/95 backdrop-blur-md border-t border-gray-700 p-4 transform transition-transform duration-300 ${selectedSeats.length > 0 ? 'translate-y-0' : 'translate-y-full'}`}>
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-gray-200 font-medium">
            {generateSummary()}
          </div>
          <button 
            onClick={handleProceed}
            className="w-full md:w-auto px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-500/30 transition-all"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
