import mongoose from "mongoose";
import productModel from "../models/productModel.js";
import seedProducts from "../data/seedProducts.js";

const waitForConnection = async () => {
    if (mongoose.connection.readyState === 1) {
        return;
    }

    await new Promise((resolve, reject) => {
        const timeout = setTimeout(() => {
            reject(new Error("MongoDB connection timed out"));
        }, 15000);

        mongoose.connection.once("connected", () => {
            clearTimeout(timeout);
            resolve();
        });

        mongoose.connection.once("error", (error) => {
            clearTimeout(timeout);
            reject(error);
        });
    });
};

const seedDatabase = async () => {
    await waitForConnection();

    const count = await productModel.countDocuments();

    if (count > 0) {
        console.log(`MongoDB already has ${count} products`);
        return;
    }

    await productModel.insertMany(seedProducts);
    console.log(`Saved ${seedProducts.length} products to MongoDB`);
};

export default seedDatabase;
