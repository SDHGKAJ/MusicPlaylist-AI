const express = require('express');
const router = express.Router();
const Song = require('../models/Song');
const History = require('../models/History');

// Get recommendations based on a song
router.get('/:songId', async (req, res) => {
  try {
    // Get the current song
    const currentSong = await Song.findById(req.params.songId);
    
    // Get user's listening history
    const history = await History.find()
      .populate('songId')
      .sort({ timestamp: -1 })
      .limit(10);
    
    // Get songs with similar genre
    const recommendations = await Song.find({
      _id: { $ne: req.params.songId }, // exclude current song
      genre: currentSong.genre
    }).limit(5);

    // Add songs from user's most listened artists
    const historyArtists = history
      .map(h => h.songId.artist)
      .reduce((acc, curr) => {
        acc[curr] = (acc[curr] || 0) + 1;
        return acc;
      }, {});

    const topArtists = Object.entries(historyArtists)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([artist]) => artist);

    const artistRecommendations = await Song.find({
      _id: { $ne: req.params.songId },
      artist: { $in: topArtists }
    }).limit(5);

    // Combine and shuffle recommendations
    const allRecommendations = [...recommendations, ...artistRecommendations];
    const shuffled = allRecommendations.sort(() => 0.5 - Math.random());

    res.json(shuffled.slice(0, 5));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;