import express from "express";
import UserKey from "../models/UserKey.js";
const router = express.Router();

// Validate key: returns role if exists
router.post("/validate-key", async (req, res) => {
  try {
    const { key } = req.body;
    if (!key) return res.status(400).json({ message: "Missing key" });
    const user = await UserKey.findOne({ key });
    if (!user) return res.status(401).json({ message: "Invalid key" });
    return res.json({ role: user.role });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
