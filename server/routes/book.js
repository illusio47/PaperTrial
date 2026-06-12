// Import Express for routing.
const express = require('express');
// Import database connection pool.
const db = require('../config/db');
// Import auth middleware for protected routes.
const authMiddleware = require('../middleware/authMiddleware');

// Create a router instance for book routes.
const router = express.Router();

// Public: list all books (optionally filter by title/author).
router.get('/', async (req, res) => {
  // Wrap logic in try/catch for error handling.
  try {
    // Read optional search query from query string.
    const { q } = req.query;
    // Build a LIKE pattern when a search term is provided.
    const like = q ? `%${q}%` : null;

    // Run filtered or unfiltered query based on search term.
    const [rows] = q
      ? await db.query(
          'SELECT * FROM books WHERE title LIKE ? OR author LIKE ? ORDER BY created_at DESC',
          [like, like]
        )
      : await db.query('SELECT * FROM books ORDER BY created_at DESC');

    // Return list of books.
    return res.json(rows);
  } catch (error) {
  console.error("BOOK ROUTE ERROR:");
  console.error(error);

  return res.status(500).json({
    message: 'Failed to fetch books',
    error: error.message
  });

  }
});

// Protected: add a book (seller).
router.post('/', authMiddleware, async (req, res) => {
  // Wrap logic in try/catch for error handling.
  try {
    // Read expected fields from request body.
    const {
      title,
      author,
      category,
      price,
      rent_price,
      type,
      book_condition,
      description,
      image_url,
    } = req.body;

    // Validate required fields.
    if (!title || !author || !price) {
      // Return 400 if required fields are missing.
      return res.status(400).json({ message: 'Title, author, price required' });
    }

    // Insert the new book using the authenticated user as seller.
    const [result] = await db.query(
      `INSERT INTO books
       (seller_id, title, author, category, price, rent_price, type, book_condition, description, image_url)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        // Use authenticated user id as seller_id.
        req.user.id,
        // Book title.
        title,
        // Book author.
        author,
        // Optional category.
        category || null,
        // Sale price.
        price,
        // Optional rent price.
        rent_price || null,
        // Optional listing type.
        type || 'sale',
        // Optional condition.
        book_condition || 'good',
        // Optional description.
        description || null,
        // Optional image URL.
        image_url || null,
      ]
    );

    // Return new book id.
    return res.status(201).json({ id: result.insertId });
  } catch (error) {
    // Return 500 on unexpected errors.
    return res.status(500).json({ message: 'Failed to add book', error: error.message });
  }
});

// Protected: delete a book (seller or admin).
router.delete('/:id', authMiddleware, async (req, res) => {
  // Wrap logic in try/catch for error handling.
  try {
    // Read book id from route params.
    const bookId = req.params.id;

    // Fetch the seller_id for the book.
    const [rows] = await db.query('SELECT seller_id FROM books WHERE id = ?', [bookId]);
    // Return 404 if book is not found.
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Book not found' });
    }

    // Check if the current user owns the book.
    const isOwner = rows[0].seller_id === req.user.id;
    // Check if the current user is an admin.
    const isAdmin = req.user.role === 'admin';

    // Deny access if user is neither owner nor admin.
    if (!isOwner && !isAdmin) {
      return res.status(403).json({ message: 'Not allowed' });
    }

    // Delete the book.
    await db.query('DELETE FROM books WHERE id = ?', [bookId]);
    // Return success message.
    return res.json({ message: 'Book deleted' });
  } catch (error) {
    // Return 500 on unexpected errors.
    return res.status(500).json({ message: 'Failed to delete book', error: error.message });
  }
});

// Export the router to be mounted by the app.
module.exports = router;