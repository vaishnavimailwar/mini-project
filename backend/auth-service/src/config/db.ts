//TODO : create the database connection file

//DONE : create the database connection file

import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const connectDB = async () => {
    try {
        const dbUri = process.env.DATABASE_URI;
        if (!dbUri) {
            console.error('DATABASE_URI is not defined in .env file');
            process.exit(1); 
        }

        await mongoose.connect(dbUri);

        console.log('MongoDB connected successfully. 🍃');
    } catch (error : any) {
        console.error('MongoDB connection failed:', error.message);
        process.exit(1);
    }
};

export default connectDB;