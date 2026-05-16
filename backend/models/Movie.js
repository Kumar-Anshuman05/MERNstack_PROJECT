// Movie Model Schema
// Flat schema with embedded show times to avoid deep nesting

const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  genre: { type: String, required: true },
  language: { type: String, required: true },
  duration: { type: Number, required: true }, // in minutes
  rating: { type: Number, min: 0, max: 10 },
  posterUrl: { type: String },
  cast: [{ type: String }],
  showTimes: [{
    date: { type: String, required: true }, // e.g., '2026-05-16'
    time: { type: String, required: true }, // e.g., '14:30'
    totalSeats: { type: Number, default: 80 },
    bookedSeats: [{ type: Number }]
  }]
});

module.exports = mongoose.model('Movie', movieSchema);
