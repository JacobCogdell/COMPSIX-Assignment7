// server.js
require('dotenv').config();
const express = require('express');
const { sequelize, Track } = require('./database/setup.js');

const app = express();
app.use(express.json());

// -----------------------------
// GET /api/tracks
// Returns all tracks
// -----------------------------
app.get('/api/tracks', async (req, res) => {
  try {
    const tracks = await Track.findAll();
    res.json(tracks);
  } catch (error) {
    console.error("Error fetching tracks:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// -----------------------------
// GET /api/tracks/:id
// Returns track by primary key
// -----------------------------
app.get('/api/tracks/:id', async (req, res) => {
  try {
    const track = await Track.findByPk(req.params.id);

    if (!track) {
      return res.status(404).json({ error: "Track not found" });
    }

    res.json(track);
  } catch (error) {
    console.error("Error fetching track:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// -----------------------------
// POST /api/tracks
// Create a new track
// -----------------------------
app.post('/api/tracks', async (req, res) => {
  const { songTitle, artistName, albumName, genre, duration, releaseYear } = req.body;

  // Input validation
  if (!songTitle || !artistName || !albumName || !genre) {
    return res.status(400).json({
      error: "songTitle, artistName, albumName, and genre are required"
    });
  }

  try {
    const newTrack = await Track.create({
      songTitle,
      artistName,
      albumName,
      genre,
      duration,
      releaseYear
    });

    res.status(201).json(newTrack);
  } catch (error) {
    console.error("Error creating track:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// -----------------------------
// PUT /api/tracks/:id
// Update an existing track
// -----------------------------
app.put('/api/tracks/:id', async (req, res) => {
  try {
    const track = await Track.findByPk(req.params.id);

    if (!track) {
      return res.status(404).json({ error: "Track not found" });
    }

    await track.update(req.body);

    res.json({ message: "Track updated successfully", track });
  } catch (error) {
    console.error("Error updating track:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// -----------------------------
// DELETE /api/tracks/:id
// Delete a track
// -----------------------------
app.delete('/api/tracks/:id', async (req, res) => {
  try {
    const deletedCount = await Track.destroy({
      where: { trackId: req.params.id }
    });

    if (deletedCount === 0) {
      return res.status(404).json({ error: "Track not found" });
    }

    res.json({ message: "Track deleted successfully" });
  } catch (error) {
    console.error("Error deleting track:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// -----------------------------
// Start server
// -----------------------------
const PORT = process.env.PORT || 3000;

sequelize.authenticate().then(() => {
  console.log("Database connected.");

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}).catch(err => {
  console.error("Failed to connect to database:", err);
});