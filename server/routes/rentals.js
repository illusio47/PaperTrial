// Import Express for routing.
const express = require('express');
// Import database connection pool.
const db = require('../config/db');
// Import auth middleware for protected routes.
const authMiddleware = require('../middleware/authMiddleware');

const logActivity = require("../utils/activityLogger");

// Create a router instance for rental routes.
const router = express.Router();

router.post("/", async (req, res) => {
  try {

    const {
      renter_id,
      listing_id,
      start_date,
      due_date
    } = req.body;

    const [[listing]] = await db.query(
      `
      SELECT rental_price_per_day
      FROM Book_Listings
      WHERE listing_id = ?
      `,
      [listing_id]
    );

    if (!listing) {
      return res.status(404).json({
        message: "Listing not found"
      });
    }

    const start = new Date(start_date);
    const end = new Date(due_date);

    const days =
      Math.ceil((end - start) / (1000 * 60 * 60 * 24));

    const totalFee =
      days * listing.rental_price_per_day;

    const [result] = await db.query(
      `
      INSERT INTO Rentals
      (
        renter_id,
        listing_id,
        start_date,
        due_date,
        rental_fee,
        rental_status
      )
      VALUES (?, ?, ?, ?, ?, 'ACTIVE')
      `,
      [
        renter_id,
        listing_id,
        start_date,
        due_date,
        totalFee
      ]
    );
    await logActivity(
    renter_id,
    "BOOK_RENTED",
    `${userName} rented "${bookTitle}".`
);

    res.status(201).json({
      message: "Rental created successfully",
      rentalId: result.insertId
    });

  } catch (error) {

    res.status(500).json({
      message: "Failed to create rental",
      error: error.message
    });

  }
});

// Protected: return a rental.
router.post("/:id/return", async (req, res) => {
  try {

    await db.query(
      `
      UPDATE Rentals
      SET rental_status = 'RETURNED'
      WHERE rental_id = ?
      `,
      [req.params.id]
    );

    res.json({
      message: "Rental returned"
    });

  } catch (error) {

    res.status(500).json({
      message: "Failed to return rental",
      error: error.message
    });

  }
});

// Protected: list rentals.
router.get("/:userId", async (req, res) => {
  try {

    const [rentals] = await db.query(
      `
      SELECT
        r.rental_id,
        r.start_date,
        r.due_date,
        r.rental_fee,
        r.rental_status,
        b.title
      FROM Rentals r
      JOIN Book_Listings bl
        ON r.listing_id = bl.listing_id
      JOIN Books b
        ON bl.book_id = b.book_id
      WHERE r.renter_id = ?
      ORDER BY r.created_at DESC
      `,
      [req.params.userId]
    );

    res.json(rentals);

  } catch (error) {

    res.status(500).json({
      message: "Failed to fetch rentals",
      error: error.message
    });

  }
});

// Export the router to be mounted by the app.
module.exports = router;