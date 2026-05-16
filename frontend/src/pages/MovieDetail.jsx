// Movie Detail Page
// Shows movie info and allows selecting a showtime

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, Clock, Globe, ArrowLeft } from 'lucide-react';
import api from '../api';

export default function MovieDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const res = await api.get(`/movies/${id}`);
        setMovie(res.data);
        if (res.data.showTimes && res.data.showTimes.length > 0) {
          // Default to first available date
          const firstDate = res.data.showTimes[0].date;
          setSelectedDate(firstDate);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchMovie();
  }, [id]);

  if (loading) return <div className="flex justify-center mt-20"><div className="spinner"></div></div>;
  if (!movie) return <div className="text-center mt-20 text-xl text-gray-400">Movie not found.</div>;

  // Group showtimes by date
  const showsByDate = movie.showTimes.reduce((acc, show) => {
    if (!acc[show.date]) acc[show.date] = [];
    acc[show.date].push(show.time);
    return acc;
  }, {});

  const dates = Object.keys(showsByDate).sort();
  const timesForSelectedDate = selectedDate ? showsByDate[selectedDate].sort() : [];

  const handlePickSeats = () => {
    if (!selectedDate || !selectedTime) return;
    navigate(`/seats/${id}?date=${selectedDate}&time=${selectedTime}`);
  };

  return (
    <div className="max-w-5xl mx-auto animate-fade-in">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-indigo-400 hover:text-indigo-300 mb-6 transition-colors">
        <ArrowLeft size={20} /> Back
      </button>

      <div className="bg-gray-800 rounded-2xl overflow-hidden shadow-xl border border-gray-700 flex flex-col md:flex-row">
        {/* Poster */}
        <div className="md:w-1/3">
          <img src={movie.posterUrl} alt={movie.title} className="w-full h-full object-cover" />
        </div>

        {/* Details */}
        <div className="p-8 md:w-2/3 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between mb-2">
              <h1 className="text-4xl font-extrabold text-white">{movie.title}</h1>
              <div className="flex items-center gap-1 bg-gray-900 px-3 py-1.5 rounded-lg text-yellow-400 font-bold border border-gray-700">
                <Star size={18} className="fill-yellow-400" />
                {movie.rating}/10
              </div>
            </div>
            
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400 mb-6">
              <span className="bg-gray-700/50 text-gray-300 px-3 py-1 rounded-full border border-gray-600">{movie.genre}</span>
              <div className="flex items-center gap-1"><Clock size={16} /> {movie.duration} min</div>
              <div className="flex items-center gap-1"><Globe size={16} /> {movie.language}</div>
            </div>

            <p className="text-gray-300 leading-relaxed mb-6">{movie.description}</p>
            
            <div className="mb-8">
              <h3 className="text-gray-500 font-semibold mb-2 uppercase text-sm tracking-wider">Cast</h3>
              <p className="text-gray-300">{movie.cast.join(', ')}</p>
            </div>
          </div>

          {/* Show Times Selection */}
          <div className="border-t border-gray-700 pt-6">
            <h3 className="text-xl font-bold mb-4 text-white">Select Show Time</h3>
            
            {/* Dates */}
            <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
              {dates.map(date => (
                <button
                  key={date}
                  onClick={() => { setSelectedDate(date); setSelectedTime(''); }}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-all ${
                    selectedDate === date ? 'bg-indigo-600 text-white shadow-[0_0_15px_rgba(99,102,241,0.4)]' : 'bg-gray-900 text-gray-400 hover:bg-gray-700 border border-gray-700'
                  }`}
                >
                  {new Date(date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                </button>
              ))}
            </div>

            {/* Times */}
            {selectedDate && (
              <div className="flex flex-wrap gap-3 mb-6">
                {timesForSelectedDate.map(time => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`px-4 py-2 rounded-lg font-mono font-medium transition-all ${
                      selectedTime === time ? 'bg-indigo-500 text-white border-indigo-400 shadow-[0_0_10px_rgba(99,102,241,0.5)]' : 'bg-gray-900 border border-gray-700 text-gray-300 hover:border-indigo-500 hover:text-indigo-400'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            )}

            <button
              onClick={handlePickSeats}
              disabled={!selectedDate || !selectedTime}
              className="w-full py-4 rounded-xl font-bold text-lg bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg disabled:shadow-none"
            >
              Pick Seats
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
