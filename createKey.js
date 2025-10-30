import mongoose from "mongoose";
import UserKey from "./models/UserKey.js";

const MONGO_URI = "mongodb+srv://Siddhant:Siddhant@cl.yrc6ius.mongodb.net/?retryWrites=true&w=majority&appName=C1";

const run = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    await UserKey.create({ key: "12345", role: "admin" });
    console.log("✅ Key created successfully!");
    process.exit();
  } catch (err) {
    console.error("❌ Error creating key:", err);
    process.exit(1);
  }
};

run();
