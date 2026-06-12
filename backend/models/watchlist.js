const mongoose = require('mongoose');

const WatchlistSchema = new mongoose.Schema({
   userId: String,
  id: Number,
  title: String,
  year: Number,
  rating: String,
  runtime: String,
  genre: String,
  poster: String,
  imdbId: String
});

module.exports = mongoose.model(
  'Watchlist',
  WatchlistSchema
);