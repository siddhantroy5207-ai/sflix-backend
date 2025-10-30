import express from "express";
import UserKey from "../models/UserKey.js";
import Genre from "../models/Genre.js";
import Movie from "../models/Movie.js";

const router = express.Router();

// NOTE: This example uses the adminKey check in body for simplicity.
// In production, implement sessions or JWT. Here admin sends current admin key in requests.

// --- User keys ---
router.get("/user-keys", async (req, res) => {
  const keys = await UserKey.find({}, "-__v");
  res.json(keys);
});

router.post("/user-keys", async (req, res) => {
  const { key, role = "user" } = req.body;
  if (!key) return res.status(400).json({ message: "Missing key" });
  const k = new UserKey({ key, role });
  await k.save();
  res.json(k);
});

router.delete("/user-keys/:id", async (req, res) => {
  await UserKey.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// --- Change admin key ---
router.put("/change-key", async (req, res) => {
  const { currentKey, newKey } = req.body;
  if (!currentKey || !newKey) return res.status(400).json({ message: "Missing" });
  const admin = await UserKey.findOne({ key: currentKey, role: "admin" });
  if (!admin) return res.status(401).json({ message: "Invalid current admin key" });
  admin.key = newKey;
  await admin.save();
  res.json({ message: "Admin key updated" });
});

// --- Genres ---
router.get("/genres", async (req, res) => {
  const g = await Genre.find().sort({ name: 1 });
  res.json(g);
});
router.post("/genres", async (req, res) => {
  const { name } = req.body;
  const g = new Genre({ name });
  await g.save();
  res.json(g);
});
router.delete("/genres/:id", async (req, res) => {
  await Genre.findByIdAndDelete(req.params.id);
  // optionally remove movies of this genre as well
  await Movie.deleteMany({ genre: req.params.id });
  res.json({ message: "Genre removed" });
});

// --- Movies (Admin create/edit/delete) ---
router.post("/movies", async (req, res) => {
  const payload = req.body;
  const movie = new Movie(payload);
  await movie.save();
  res.json(movie);
});

router.put("/movies/:id", async (req, res) => {
  const updated = await Movie.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

router.delete("/movies/:id", async (req, res) => {
  await Movie.findByIdAndDelete(req.params.id);
  res.json({ message: "Movie deleted" });
});

export default router;
