// Import Express for routing.
const express = require('express');
// Import database connection pool.
const db = require('../config/db');
// Import auth middleware for protected routes.
const authMiddleware = require('../middleware/authMiddleware');

const logActivity = require("../utils/activityLogger");

// Create a router instance for book routes.
const router = express.Router();

router.get('/test', (req, res) => {
  res.json({
    message: 'Book route working'
  });
});

// Public: list all books (optionally filter by title/author).
router.get('/', async (req, res) => {
  // Wrap logic in try/catch for error handling.
  try {
    // Read optional search query from query string.
    const { q } = req.query;
    // Build a LIKE pattern when a search term is provided.
    const like = q ? `%${q}%` : null;

    // Run filtered or unfiltered query based on search term.
    const [rows] = await db.query(`
      SELECT
          bl.listing_id,
          b.book_id,
          b.title,
          a.author_name,
          bl.condition_type,
          bl.selling_price,
          bl.rental_price_per_day,
          bl.status,
          bl.listing_type,
          b.description
      FROM Book_Listings bl
      JOIN Books b
          ON bl.book_id = b.book_id
      JOIN Authors a
          ON b.author_id = a.author_id
      ORDER BY bl.created_at DESC
      `);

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
router.post("/", authMiddleware, async (req, res) => {
  try {
    const {
      title,
      author,
      price,
      rent_price,
      type,
      book_condition,
      description
    } = req.body;

    if (!title || !author || !price) {
      return res.status(400).json({
        message: "Title, Author and Price are required"
      });
    }

    // Check if author exists
    let [authors] = await db.query(
      "SELECT author_id FROM Authors WHERE author_name = ?",
      [author]
    );

    let authorId;

    if (authors.length > 0) {
      authorId = authors[0].author_id;
    } else {
      const [authorResult] = await db.query(
        "INSERT INTO Authors (author_name) VALUES (?)",
        [author]
      );

      authorId = authorResult.insertId;
    }

    // Insert book
    const [bookResult] = await db.query(
      `
      INSERT INTO Books
      (
        title,
        author_id,
        description
      )
      VALUES (?, ?, ?)
      `,
      [
        title,
        authorId,
        description || null
      ]
    );

    const bookId = bookResult.insertId;

    // Insert listing
    const [listingResult] = await db.query(
      `
      INSERT INTO Book_Listings
      (
        book_id,
        seller_id,
        condition_type,
        selling_price,
        rental_price_per_day,
        listing_type,
        quantity,
        status
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `,
      [
        bookId,
        req.user.id,
        (book_condition || "GOOD").toUpperCase(),
        price,
        rent_price || null,
        (type || "SELL").toUpperCase(),
        1,
        "ACTIVE"
      ]
    );
    
    await logActivity(req.user.id, "BOOK_ADDED", `Book added: ${title}`);

    return res.status(201).json({
      message: "Book added successfully",
      listingId: listingResult.insertId
    });

  } catch (error) {

    console.error(error);

    return res.status(500).json({
      message: "Failed to add book",
      error: error.message
    });

  }
});

router.get("/:id", async (req, res) => {
  try {

    const [rows] = await db.query(
      `
      SELECT
        bl.listing_id,
        b.title,
        a.author_name,
        bl.selling_price,
        bl.rental_price_per_day,
        bl.condition_type,
        b.description,
        u.full_name AS seller_name
      FROM Book_Listings bl
      JOIN Books b
        ON bl.book_id = b.book_id
      JOIN Authors a
        ON b.author_id = a.author_id
      JOIN Users u
        ON bl.seller_id = u.user_id
      WHERE bl.listing_id = ?
      `,
      [req.params.id]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        message: "Book not found"
      });
    }

    res.json(rows[0]);

  } catch (error) {

    res.status(500).json({
      message: "Failed to fetch book",
      error: error.message
    });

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