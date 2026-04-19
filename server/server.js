require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const corsMiddleware = require('./src/middleware/cors');
const loggerMiddleware = require('./src/middleware/logger');
const errorHandler = require('./src/middleware/errorHandler');

const buildingsRouter = require('./src/routes/buildings');
const roomsRouter = require('./src/routes/rooms');
const routeRouter = require('./src/routes/route');
const beaconsRouter = require('./src/routes/beacons');
const locationRouter = require('./src/routes/location');

const app = express();

// Middleware
app.use(corsMiddleware);
app.use(express.json());
app.use(loggerMiddleware);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date(), version: '1.0.0' });
});

// Routes
app.use('/api/buildings', buildingsRouter);
app.use('/api/rooms', roomsRouter);
app.use('/api/route', routeRouter);
app.use('/api/beacons', beaconsRouter);
app.use('/api/location', locationRouter);

// Global Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/campusar';

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch(err => {
    console.error('Failed to connect to MongoDB', err);
    process.exit(1);
  });
