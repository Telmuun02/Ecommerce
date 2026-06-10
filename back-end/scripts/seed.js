import "dotenv/config";
import connectDB from "../config/mongodb.js";
import seedDatabase from "../utils/seedDatabase.js";
import mongoose from "mongoose";

const run = async () => {
    try {
        await connectDB();
        await seedDatabase();
        console.log("Seed complete");
    } catch (error) {
        console.error("Seed failed:", error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
};

run();
