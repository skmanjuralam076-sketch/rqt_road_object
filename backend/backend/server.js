    // Import necessary packages
    const express = require('express');
    const mongoose = require('mongoose');
    const dotenv = require('dotenv');
    const cors = require('cors');
    const path = require('path');
    
    // Load environment variables from .env file
    dotenv.config();
    
    // Import routes
    const authRoutes = require('./routes/authRoutes');
    const courseRoutes = require('./routes/courseRoutes');
    const userRoutes = require('./routes/userRoutes');
    
    // Initialize Express app
    const app = express();
    
    // Middleware
    app.use(cors()); // Enable Cross-Origin Resource Sharing
    app.use(express.json()); // Parse JSON request bodies
    
    // Connect to MongoDB
    mongoose.connect(process.env.MONGO_URI)
      .then(() => console.log('MongoDB connected successfully.'))
      .catch(err => console.error('MongoDB connection error:', err));
    
    // API Routes
    app.use('/api/auth', authRoutes);
    app.use('/api/courses', courseRoutes);
    app.use('/api/users', userRoutes);
    
    // Define the port
    const PORT = process.env.PORT || 5000;
    
    // Start the server
    app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
    

