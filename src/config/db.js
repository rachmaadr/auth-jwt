import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();
const connectDB = async () => {
    try {
        const dbUrl = process.env.DB_URL;
        const dbName = process.env.DB_NAME;

        await mongoose.connect(`${dbUrl}${dbName}`);
        console.info("Database connected");
    } catch (error) {
        console.error("Database connection error", error.message);
        process.exit(1);
        
    }
}

export default connectDB;