import mongoose from "mongoose";

const connectDB = async () => {
    if (mongoose.connection.readyState >= 1) {
        return;
    }

    mongoose.connection.on("connected", () => {
        console.log("DB connected");
    });

    mongoose.connection.on("error", (error) => {
        console.error("MongoDB connection error:", error.message);
    });

    const uri = process.env.MONGODB_URI;

    if (!uri) {
        throw new Error("MONGODB_URI is missing in .env");
    }

    const dbName = process.env.MONGODB_DB || "e-commerce";
    const connectionUri = uri.endsWith("/") ? `${uri}${dbName}` : `${uri}/${dbName}`;

    await mongoose.connect(connectionUri);
};

export default connectDB;
