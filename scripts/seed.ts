/**
 * Seed script for Rah-e-Danesh Course Aggregator
 * Run: npm run seed
 * Requires: MONGODB_URI in .env.local (or defaults to mongodb://localhost:27017/rah-e-danesh)
 */

import mongoose from "mongoose";
import { SAMPLE_COURSES } from "../src/data/sampleCourses";

const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/rah-e-danesh";

const CourseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    provider: { type: String, required: true },
    url: { type: String, required: true },
    category: { type: String, required: true },
    language: { type: [String], required: true },
    isFree: { type: Boolean, required: true },
    thumbnailUrl: { type: String, default: "" },
    rating: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const Course =
  mongoose.models.Course || mongoose.model("Course", CourseSchema);

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB");

    const coursesToSeed = SAMPLE_COURSES.map(({ _id, ...rest }) => rest);

    await Course.deleteMany({});
    await Course.insertMany(coursesToSeed);

    console.log(`Seeded ${coursesToSeed.length} courses successfully.`);
  } catch (err) {
    console.error("Seed failed:", err);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    console.log("Disconnected from MongoDB");
  }
}

seed();
