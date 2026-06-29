// Import Express for routing.
const express = require('express');
// Import database connection pool.
const db = require('../config/db');
// Import auth middleware for protected routes.
const authMiddleware = require('../middleware/authMiddleware');

const logActivity = require("../utils/activityLogger");

// Create a router instance for order routes.
const router = express.Router();

// Protected: create order (buy a book).
router.post("/", async (req, res) => {
  try {

    const {
      buyer_id,
      listing_id,
      quantity
    } = req.body;

    const [[listing]] = await db.query(
      `
      SELECT selling_price
      FROM Book_Listings
      WHERE listing_id = ?
      `,
      [listing_id]
    );

    await logActivity( buyerId,
    "ORDER_PLACED",
    `${buyerName} ordered "${bookTitle}".`);

    
    if (!listing) {
      return res.status(404).json({
        message: "Listing not found"
      });
    }

    const totalAmount =
      listing.selling_price * quantity;

    const [orderResult] = await db.query(
      `
      INSERT INTO Orders
      (buyer_id, total_amount, order_status)
      VALUES (?, ?, 'PENDING')
      `,
      [buyer_id, totalAmount]
    );

    await db.query(
      `
      INSERT INTO Order_Items
      (order_id, listing_id, quantity, unit_price)
      VALUES (?, ?, ?, ?)
      `,
      [
        orderResult.insertId,
        listing_id,
        quantity,
        listing.selling_price
      ]
    );

    res.status(201).json({
      message: "Order created successfully",
      orderId: orderResult.insertId
    });

  } catch (error) {

    res.status(500).json({
      message: "Failed to create order",
      error: error.message
    });

  }
});
// Protected: list buyer orders.
router.get("/:userId", async (req, res) => {
  try {

    const [orders] = await db.query(`
      SELECT
        o.order_id,
        o.total_amount,
        o.order_status,
        o.created_at,
        b.title
      FROM Orders o
      JOIN Order_Items oi
        ON o.order_id = oi.order_id
      JOIN Book_Listings bl
        ON oi.listing_id = bl.listing_id
      JOIN Books b
        ON bl.book_id = b.book_id
      WHERE o.buyer_id = ?
      ORDER BY o.created_at DESC
    `, [req.params.userId]);

    res.json(orders);

  } catch (error) {

    res.status(500).json({
      message: "Failed to fetch orders",
      error: error.message
    });

  }
});

// Export the router to be mounted by the app.
module.exports = router;