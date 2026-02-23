import mongoose from 'mongoose';

export async function connectToMongo() {
    //if (mongoose.connection.readyState >= 1) return;
    try {
        return await mongoose.connect(String(process.env.MONGODB_URI));
    } catch (e) {
        console.error(e);
    }
}