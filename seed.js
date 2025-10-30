import mongoose from "mongoose";
import dotenv from "dotenv";
import UserKey from "./models/UserKey.js";
import Genre from "./models/Genre.js";
import Movie from "./models/Movie.js";

dotenv.config();

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected for seeding");

  // clear (optional)
  // await UserKey.deleteMany({});
  // await Genre.deleteMany({});
  // await Movie.deleteMany({});

  // Create admin key and a demo user key if not exists
  const adminKey = "ADMIN_SUPER_KEY";
  const userKey = "USER_DEMO_KEY";

  await UserKey.updateOne({ key: adminKey }, { key: adminKey, role: "admin" }, { upsert: true });
  await UserKey.updateOne({ key: userKey }, { key: userKey, role: "user" }, { upsert: true });

  // Create genres
  const gAction = await Genre.findOneAndUpdate({ name: "Action" }, { name: "Action" }, { upsert: true, new: true });
  const gComedy = await Genre.findOneAndUpdate({ name: "Comedy" }, { name: "Comedy" }, { upsert: true, new: true });

  // Sample movies (poster URLs public)
  await Movie.updateOne({ title: "Pathaan" }, {
    title: "Pathaan",
    director: "Atlee",
    releaseYear: "2023",
    rating: 4.8,
    posterUrl: "https://m.media-amazon.com/images/M/MV5BNDdkN...jpg", // replace with proper poster URL if needed
    synopsis: "An Indian agent races against a doomsday clock as a ruthless mercenary mounts an apocalyptic attack.",
    trailerUrl: "https://www.youtube.com/watch?v=vuq4z34wENw",
    cast: [{ actor: "SRK", role: "Pathaan" }],
    genre: gAction._id
  }, { upsert: true });

  await Movie.updateOne({ title: "Housefull" }, {
    title: "Housefull",
    director: "Sajid Khan",
    releaseYear: "2010",
    rating: 3.4,
    posterUrl: "https://upload.wikimedia.org/wikipedia/en/...housefull.jpg",
    synopsis: "A comedy of errors about relationships, love and family.",
    trailerUrl: "https://www.youtube.com/watch?v=example",
    cast: [{ actor: "Akshay Kumar", role: "Lead" }],
    genre: gComedy._id
  }, { upsert: true });

  console.log("Seed done. Admin key:", adminKey, "User key:", userKey);
  process.exit(0);
};

run().catch(err => { console.error(err); process.exit(1); });
