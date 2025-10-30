import express from "express";
import Movie from "../models/Movie.js";
import Genre from "../models/Genre.js";
const router = express.Router();

// Public endpoints used by frontend

// GET all movies with genre populated
router.get("/", async (req, res) => {
  const movies = await Movie.find().populate("genre", "name");
  res.json(movies);
});

// GET single movie
router.get("/:id", async (req, res) => {
  const movie = await Movie.findById(req.params.id).populate("genre", "name");
  if (!movie) return res.status(404).json({ message: "Not found" });
  res.json(movie);
});

// Search by title (exact partial)
router.get("/search/title/:q", async (req, res) => {
  const q = req.params.q;
  const movies = await Movie.find({ title: { $regex: q, $options: "i" } }).populate("genre", "name");
  res.json(movies);
});

// Genres list for frontend browse
router.get("/genres/list", async (req, res) => {
  const genres = await Genre.find().sort({ name: 1 });
  // also include movies per genre
  const results = [];
  for (const g of genres) {
    const movies = await Movie.find({ genre: g._id }).limit(50);
    results.push({ genre: g, movies });
  }
  res.json(results);
});

export default router;
