// Import Express for routing.
const express = require('express');
// Import database connection pool.
const db = require('../config/db');
// Import auth middleware for protected routes.
const authMiddleware = require('../middleware/authMiddleware');

// Create a router instance for rental routes.
const router = express.Router();

// Protected: create rental.
router.post('/', authMiddleware, async (req, res) => {
  // Wrap logic in try/catch for error handling.
  try {
    // Read required fields from request body.
    const { book_id, start_date, due_date, fee } = req.body;

    // Validate required fields.
    if (!book_id || !start_date || !due_date || !fee) {
      // Return 400 if required fields are missing.
      return res.status(400).json({ message: 'book_id, start_date, due_date, fee required' });
    }

    // Insert a new rental for the authenticated buyer.
    const [result] = await db.query(
      'INSERT INTO rentals (buyer_id, book_id, start_date, due_date, fee) VALUES (?, ?, ?, ?, ?)',
      [req.user.id, book_id, start_date, due_date, fee]
    );

    // Return new rental id.
    return res.status(201).json({ id: result.insertId });
  } catch (error) {
    // Return 500 on unexpected errors.
    return res.status(500).json({ message: 'Failed to create rental', error: error.message });
  }
});

// Protected: return a rental.
router.post('/:id/return', authMiddleware, async (req, res) => {
  // Wrap logic in try/catch for error handling.
  try {
    // Read rental id from route params.
    const rentalId = req.params.id;

    // Update rental status to returned for the authenticated buyer.
    const [result] = await db.query(
      'UPDATE rentals SET status = ? WHERE id = ? AND buyer_id = ?',
      ['returned', rentalId, req.user.id]
    );

    // If no rows changed, rental was not found.
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Rental not found' });
    }

    // Return success message.
    return res.json({ message: 'Rental returned' });
  } catch (error) {
    // Return 500 on unexpected errors.
    return res.status(500).json({ message: 'Failed to return rental', error: error.message });
  }
});

// Protected: list rentals.
router.get('/', authMiddleware, async (req, res) => {
  // Wrap logic in try/catch for error handling.
  try {
    // Fetch rentals for the authenticated buyer.
    const [rows] = await db.query(
      'SELECT * FROM rentals WHERE buyer_id = ? ORDER BY id DESC',
      [req.user.id]
    );
    // Return rentals list.
    return res.json(rows);
  } catch (error) {
    // Return 500 on unexpected errors.
    return res.status(500).json({ message: 'Failed to fetch rentals', error: error.message });
  }
});

// Export the router to be mounted by the app.
module.exports = router;