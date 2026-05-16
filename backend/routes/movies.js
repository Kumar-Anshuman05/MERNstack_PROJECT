// Movie Routes
// Handle movie listing, filtering, detail, and seat availability

const express = require('express');
const Movie = require('../models/Movie');

const router = express.Router();

// GET /api/movies?genre=&search=
router.get('/', async (req, res) => {
  try {
    const { genre, search } = req.query;
    let query = {};
    if (genre && genre !== 'All') {
      query.genre = genre;
    }
    if (search) {
      query.title = { $regex: search, $options: 'i' };
    }
    const movies = await Movie.find(query);
    res.json(movies);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/movies/:id
router.get('/:id', async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }
    res.json(movie);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/movies/:id/seats?date=&time=
router.get('/:id/seats', async (req, res) => {
  try {
    const { date, time } = req.query;
    const movie = await Movie.findById(req.params.id);
    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    const showTime = movie.showTimes.find(st => st.date === date && st.time === time);
    if (!showTime) {
      return res.status(404).json({ message: 'Show time not found' });
    }

    res.json({
      totalSeats: showTime.totalSeats,
      bookedSeats: showTime.bookedSeats
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
