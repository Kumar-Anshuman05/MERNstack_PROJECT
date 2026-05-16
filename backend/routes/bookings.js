// Booking Routes
// Protected routes for creating, getting, and cancelling bookings

const express = require('express');
const Booking = require('../models/Booking');
const Movie = require('../models/Movie');
const auth = require('../middleware/auth');

const router = express.Router();

// POST /api/bookings/create
router.post('/create', auth, async (req, res) => {
  try {
    const { movieId, showDate, showTime, seats, totalPrice, paymentId } = req.body;
    
    // Check if seats are already booked
    const movie = await Movie.findById(movieId);
    if (!movie) return res.status(404).json({ message: 'Movie not found' });

    const show = movie.showTimes.find(st => st.date === showDate && st.time === showTime);
    if (!show) return res.status(404).json({ message: 'Show not found' });

    const alreadyBooked = seats.some(seat => show.bookedSeats.includes(seat));
    if (alreadyBooked) {
      return res.status(400).json({ message: 'Some seats are already booked. Please re-select.' });
    }

    // Atomically push seats to bookedSeats
    await Movie.updateOne(
      { _id: movieId, 'showTimes.date': showDate, 'showTimes.time': showTime },
      { $addToSet: { 'showTimes.$.bookedSeats': { $each: seats } } }
    );

    const newBooking = new Booking({
      userId: req.user.id,
      movieId,
      showDate,
      showTime,
      seats,
      totalPrice,
      paymentId,
      status: 'confirmed'
    });
    
    await newBooking.save();
    res.json(newBooking);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/bookings/my-bookings
router.get('/my-bookings', auth, async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.user.id })
      .populate('movieId', 'title posterUrl')
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// PUT /api/bookings/cancel/:id
router.put('/cancel/:id', auth, async (req, res) => {
  try {
    const booking = await Booking.findOne({ _id: req.params.id, userId: req.user.id });
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    if (booking.status === 'cancelled') return res.status(400).json({ message: 'Already cancelled' });

    // Release seats
    await Movie.updateOne(
      { _id: booking.movieId, 'showTimes.date': booking.showDate, 'showTimes.time': booking.showTime },
      { $pullAll: { 'showTimes.$.bookedSeats': booking.seats } }
    );

    booking.status = 'cancelled';
    await booking.save();
    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
