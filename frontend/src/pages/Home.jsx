// Home Page
// Displays movie list with genre filters and search

import React, { useState, useEffect } from 'react';
import api from '../api';
import MovieCard from '../components/MovieCard';
import { Search, Film } from 'lucide-react';

const GENRES = ['All', 'Action', 'Drama', 'Comedy'];

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/movies?genre=${genre}&search=${search}`);
        setMovies(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    // Debounce search
    const timer = setTimeout(() => fetchMovies(), 300);
    return () => clearTimeout(timer);
  }, [search, genre]);

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <div className="mb-10 text-center py-8">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-500">
          Book Your Next Experience
        </h1>
        <p className="text-gray-400 max-w-xl mx-auto">Discover the best movies playing right now and grab your favorite seats before they're gone.</p>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
        <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
          {GENRES.map(g => (
            <button
              key={g}
              onClick={() => setGenre(g)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all whitespace-nowrap ${
                genre === g ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
        <div className="relative w-full md:w-64">
          <input
            type="text"
            placeholder="Search movies..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-gray-800 border border-gray-700 rounded-full py-2 pl-10 pr-4 text-white focus:outline-none focus:border-indigo-500 transition-colors"
          />
          <Search className="absolute left-3 top-2.5 text-gray-500" size={18} />
        </div>
      </div>

      {/* Movie Grid */}
      {loading ? (
        <div className="flex justify-center my-20"><div className="spinner"></div></div>
      ) : movies.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {movies.map(movie => <MovieCard key={movie._id} movie={movie} />)}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-gray-500">
          <Film size={48} className="mb-4 opacity-50" />
          <h3 className="text-xl font-bold">No movies found</h3>
          <p>Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
}
