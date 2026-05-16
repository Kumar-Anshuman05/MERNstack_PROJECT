// Movie Card Component
// Displays movie summary in a grid layout

import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock } from 'lucide-react';

export default function MovieCard({ movie }) {
  return (
    <Link to={`/movie/${movie._id}`} className="group bg-gray-800 rounded-xl overflow-hidden hover:ring-2 hover:ring-indigo-500 transition-all shadow-lg hover:shadow-indigo-500/20">
      <div className="relative aspect-[2/3] overflow-hidden">
        <img 
          src={movie.posterUrl} 
          alt={movie.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-2 right-2 bg-gray-900/80 backdrop-blur-sm px-2 py-1 rounded-md flex items-center gap-1 text-sm font-semibold text-yellow-400">
          <Star size={14} className="fill-yellow-400" />
          {movie.rating}
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-lg mb-1 truncate text-white">{movie.title}</h3>
        <div className="flex items-center justify-between text-gray-400 text-sm">
          <span className="bg-gray-700 px-2 py-0.5 rounded text-xs">{movie.genre}</span>
          <div className="flex items-center gap-1">
            <Clock size={14} />
            <span>{movie.duration} min</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
