// Import Express for routing.
const express = require('express');
// Import database connection pool.
const db = require('../config/db');
// Import auth middleware for protected routes.
const authMiddleware = require('../middleware/authMiddleware');

// Create a router instance for order routes.
const router = express.Router();

// Protected: create order (buy a book).
router.post('/', authMiddleware, async (req, res) => {
  // Wrap logic in try/catch for error handling.
  try {
    // Read required fields from request body.
    const { book_id, total_price } = req.body;

    // Validate required fields.
    if (!book_id || !total_price) {
      // Return 400 if required fields are missing.
      return res.status(400).json({ message: 'book_id and total_price required' });
    }

    // Insert a new order for the authenticated buyer.
    const [result] = await db.query(
      'INSERT INTO orders (buyer_id, book_id, total_price) VALUES (?, ?, ?)',
      [req.user.id, book_id, total_price]
    );

    // Return new order id.
    return res.status(201).json({ id: result.insertId });
  } catch (error) {
    // Return 500 on unexpected errors.
    return res.status(500).json({ message: 'Failed to create order', error: error.message });
  }
});

// Protected: list buyer orders.
router.get('/', authMiddleware, async (req, res) => {
  // Wrap logic in try/catch for error handling.
  try {
    // Fetch orders for the authenticated buyer.
    const [rows] = await db.query(
      'SELECT * FROM orders WHERE buyer_id = ? ORDER BY created_at DESC',
      [req.user.id]
    );
    // Return orders list.
    return res.json(rows);
  } catch (error) {
    // Return 500 on unexpected errors.
    return res.status(500).json({ message: 'Failed to fetch orders', error: error.message });
  }
});

// Export the router to be mounted by the app.
module.exports = router;