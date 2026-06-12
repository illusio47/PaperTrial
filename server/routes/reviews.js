// Import Express for routing.
const express = require('express');
// Import database connection pool.
const db = require('../config/db');
// Import auth middleware for protected routes.
const authMiddleware = require('../middleware/authMiddleware');

// Create a router instance for review routes.
const router = express.Router();

// Public: list reviews (optionally by book_id).
router.get('/', async (req, res) => {
  // Wrap logic in try/catch for error handling.
  try {
    // Read optional book_id filter from query string.
    const { book_id } = req.query;

    // Run filtered or unfiltered query based on book_id.
    const [rows] = book_id
      ? await db.query('SELECT * FROM reviews WHERE book_id = ? ORDER BY created_at DESC', [book_id])
      : await db.query('SELECT * FROM reviews ORDER BY created_at DESC');

    // Return list of reviews.
    return res.json(rows);
  } catch (error) {
    // Return 500 on unexpected errors.
    return res.status(500).json({ message: 'Failed to fetch reviews', error: error.message });
  }
});

// Protected: add review.
router.post('/', authMiddleware, async (req, res) => {
  // Wrap logic in try/catch for error handling.
  try {
    // Read expected fields from request body.
    const { book_id, seller_id, rating, comment } = req.body;

    // Validate required fields.
    if (!rating || (!book_id && !seller_id)) {
      // Return 400 if required fields are missing.
      return res.status(400).json({ message: 'rating and book_id or seller_id required' });
    }

    // Insert the new review using the authenticated user as reviewer.
    const [result] = await db.query(
      'INSERT INTO reviews (reviewer_id, book_id, seller_id, rating, comment) VALUES (?, ?, ?, ?, ?)',
      [req.user.id, book_id || null, seller_id || null, rating, comment || null]
    );

    // Return new review id.
    return res.status(201).json({ id: result.insertId });
  } catch (error) {
    // Return 500 on unexpected errors.
    return res.status(500).json({ message: 'Failed to add review', error: error.message });
  }
});

// Export the router to be mounted by the app.
module.exports = router;