// TODO : create the routes to patient and the doctor functions


import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db';    
import patientRoutes from './routes/patientRoutes';
import doctorRoutes from './routes/doctorRoutes';
import adminRoutes from './routes/adminRoutes';
// ... other imports for database connection, etc.

dotenv.config();

connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// All patient-related routes
app.use('/auth/patient', patientRoutes);

// All doctor-related routes
app.use('/auth/doctor', doctorRoutes);

// All admin-related routes
app.use('/auth/admin', adminRoutes);

// ... rest of your server setup
const PORT = process.env.PORT || 3002;
app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
});