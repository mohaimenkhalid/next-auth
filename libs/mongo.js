import mongoose from 'mongoose';
import process from "next/dist/build/webpack/loaders/resolve-url-loader/lib/postcss";

export async function connectToMongo() {
    try {
        return await mongoose.connect(String(process.env.MONGODB_URI));
    } catch (e) {
        console.error(e);
    }
}