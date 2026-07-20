
import express from 'express';
import dotenv from 'dotenv';
dotenv.config();

import cors from 'cors';


import connectDB from './config/db.js';


// Routes Imports
import authRoutes from './auth/route.js';

    
const app = express();
const PORT = process.env.PORT || 5000;



// Middlewares
app.use(express.json());
app.use(cors());

// Database connection
connectDB();

// API Routes
app.use('/auth', authRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});