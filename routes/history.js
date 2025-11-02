const express = require('express');
const router = express.Router();
const History = require('../models/History');

// Get user's listening history
router.get('/', async (req, res) => {
  try {
    const history = await History.find()
      .populate('songId')
      .sort({ timestamp: -1 });
    res.json(history);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add song to history
router.post('/', async (req, res) => {
  const history = new History({
    songId: req.body.songId
  });

  try {
    const newHistory = await history.save();
    res.status(201).json(newHistory);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;