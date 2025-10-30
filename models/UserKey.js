import mongoose from "mongoose";

const userKeySchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true },
  role: { type: String, enum: ["user", "admin"], default: "user" },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("UserKey", userKeySchema);
