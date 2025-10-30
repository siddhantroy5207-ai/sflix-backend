import mongoose from "mongoose";

const movieSchema = new mongoose.Schema({
  title: { type: String, required: true },
  director: String,
  releaseYear: String,
  rating: { type: Number, default: 0 },
  posterUrl: String,
  synopsis: String,
  trailerUrl: String, // either full YouTube URL or ID
  cast: [{ actor: String, role: String }],
  genre: { type: mongoose.Schema.Types.ObjectId, ref: "Genre" },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Movie", movieSchema);
