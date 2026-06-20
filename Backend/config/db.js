import mongoose from "mongoose";

export const connectDB = async () =>{
    const mongoUri = process.env.MONGODB_URI;

    if (!mongoUri || mongoUri === "your_mongodb_connection_string") {
        throw new Error("MONGODB_URI is missing. Update Backend/.env before starting the server.");
    }

    try {
        await mongoose.connect(mongoUri);
        console.log('DB CONNECTED');
    } catch (error) {
        if (error?.codeName === 'AtlasError' || error?.code === 8000) {
            throw new Error(
                "MongoDB authentication failed. Check the username/password inside MONGODB_URI in Backend/.env.",
            );
        }

        throw error;
    }
}
