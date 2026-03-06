import mongoose from "mongoose";
import seedAdmin from "./seed-admin.js";
const connectDB = async () => {
    try {
        const mongoURI = process.env.MONGO_URI || "mongodb://mongodb:27017/biomed";
        await mongoose.connect(mongoURI);
        await seedAdmin();
        console.log("MongoDB connected");
    }
    catch (error) {
        console.error("Database connection error", error);
        process.exit(1);
    }
};
export default connectDB;
