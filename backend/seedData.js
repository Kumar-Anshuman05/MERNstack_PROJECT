// Seed Database script
// Populates MongoDB with initial 6 movies and showtimes

const mongoose = require('mongoose');
const Movie = require('./models/Movie');
require('dotenv').config();

const movies = [
  {
    title: 'Action Blast',
    description: 'An explosive action movie that keeps you on the edge of your seat.',
    genre: 'Action',
    language: 'English',
    duration: 120,
    rating: 8.5,
    posterUrl: 'https://placehold.co/300x450?text=Action+Blast',
    cast: ['John Doe', 'Jane Smith'],
    showTimes: [
      { date: '2026-05-20', time: '10:00', totalSeats: 80, bookedSeats: [] },
      { date: '2026-05-20', time: '14:00', totalSeats: 80, bookedSeats: [] },
      { date: '2026-05-20', time: '18:00', totalSeats: 80, bookedSeats: [] }
    ]
  },
  {
    title: 'The Great Chase',
    description: 'A thrilling car chase across Europe.',
    genre: 'Action',
    language: 'English',
    duration: 110,
    rating: 7.9,
    posterUrl: 'https://placehold.co/300x450?text=The+Great+Chase',
    cast: ['Bob Johnson', 'Alice Wong'],
    showTimes: [
      { date: '2026-05-20', time: '11:00', totalSeats: 80, bookedSeats: [] },
      { date: '2026-05-20', time: '15:00', totalSeats: 80, bookedSeats: [] },
      { date: '2026-05-20', time: '19:00', totalSeats: 80, bookedSeats: [] }
    ]
  },
  {
    title: 'Tears of Joy',
    description: 'A heartwarming drama about family and love.',
    genre: 'Drama',
    language: 'English',
    duration: 135,
    rating: 9.1,
    posterUrl: 'https://placehold.co/300x450?text=Tears+of+Joy',
    cast: ['Mary Evans', 'Tom Clark'],
    showTimes: [
      { date: '2026-05-20', time: '10:30', totalSeats: 80, bookedSeats: [] },
      { date: '2026-05-20', time: '14:30', totalSeats: 80, bookedSeats: [] },
      { date: '2026-05-20', time: '18:30', totalSeats: 80, bookedSeats: [] }
    ]
  },
  {
    title: 'Silent Echoes',
    description: 'A gripping drama about uncovering past secrets.',
    genre: 'Drama',
    language: 'English',
    duration: 140,
    rating: 8.8,
    posterUrl: 'https://placehold.co/300x450?text=Silent+Echoes',
    cast: ['Liam Neeson', 'Emma Stone'],
    showTimes: [
      { date: '2026-05-20', time: '12:00', totalSeats: 80, bookedSeats: [] },
      { date: '2026-05-20', time: '16:00', totalSeats: 80, bookedSeats: [] },
      { date: '2026-05-20', time: '20:00', totalSeats: 80, bookedSeats: [] }
    ]
  },
  {
    title: 'Laugh Out Loud',
    description: 'The funniest comedy of the year.',
    genre: 'Comedy',
    language: 'English',
    duration: 95,
    rating: 7.5,
    posterUrl: 'https://placehold.co/300x450?text=Laugh+Out+Loud',
    cast: ['Kevin Hart', 'Seth Rogen'],
    showTimes: [
      { date: '2026-05-20', time: '09:00', totalSeats: 80, bookedSeats: [] },
      { date: '2026-05-20', time: '13:00', totalSeats: 80, bookedSeats: [] },
      { date: '2026-05-20', time: '17:00', totalSeats: 80, bookedSeats: [] }
    ]
  },
  {
    title: 'Crazy Vacation',
    description: 'A family vacation goes hilariously wrong.',
    genre: 'Comedy',
    language: 'English',
    duration: 105,
    rating: 8.0,
    posterUrl: 'https://placehold.co/300x450?text=Crazy+Vacation',
    cast: ['Steve Carell', 'Tina Fey'],
    showTimes: [
      { date: '2026-05-20', time: '11:30', totalSeats: 80, bookedSeats: [] },
      { date: '2026-05-20', time: '15:30', totalSeats: 80, bookedSeats: [] },
      { date: '2026-05-20', time: '19:30', totalSeats: 80, bookedSeats: [] }
    ]
  }
];

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/cinebook')
  .then(async () => {
    console.log('MongoDB Connected for Seeding');
    await Movie.deleteMany({});
    await Movie.insertMany(movies);
    console.log('Database seeded successfully!');
    process.exit();
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
