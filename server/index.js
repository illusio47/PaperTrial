// Import the Express framework.
const express = require('express');

// Import CORS middleware.
const cors = require('cors');

// Load environment variables from .env into process.env.
require('dotenv').config();

// Import route handlers.
const authRoutes = require('./routes/auth');
const bookRoutes = require('./routes/book');
const orderRoutes = require('./routes/orders');
const rentalRoutes = require('./routes/rentals');
const reviewRoutes = require('./routes/reviews');

// Create an Express application instance.
const app = express();

// Choose port from env, fallback to 5000.
const PORT = process.env.PORT || 5000;

// Enable Cross-Origin Resource Sharing.
app.use(cors());

// Parse JSON request bodies.
app.use(express.json());

// Mount routes.
app.use('/api/auth', authRoutes);
app.use('/api/book', bookRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/rentals', rentalRoutes);
app.use('/api/reviews', reviewRoutes);

// Health check route (optional)
app.get('/', (req, res) => {
  res.send('PaperTrail API Running');
});

// Start the HTTP server.
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});