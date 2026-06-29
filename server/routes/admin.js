const express = require("express");
const db = require("../config/db");

const router = express.Router();

router.get("/analytics", async (req, res) => {
  try {

    const [[users]] = await db.query(
      "SELECT COUNT(*) AS totalUsers FROM Users"
    );

    const [[books]] = await db.query(
      "SELECT COUNT(*) AS totalBooks FROM Book_Listings"
    );

    const [[orders]] = await db.query(
      "SELECT COUNT(*) AS totalOrders FROM Orders"
    );

    const [[rentals]] = await db.query(
      "SELECT COUNT(*) AS activeRentals FROM Rentals WHERE rental_status='ACTIVE'"
    );

    const [[reports]] = await db.query(
      "SELECT COUNT(*) AS pendingReports FROM Reports WHERE status='PENDING'"
    );

    res.json({
      totalUsers: users.totalUsers,
      totalBooks: books.totalBooks,
      totalOrders: orders.totalOrders,
      activeRentals: rentals.activeRentals,
      pendingReports: reports.pendingReports
    });

  } catch (error) {

    res.status(500).json({
      message: "Analytics error",
      error: error.message
    });

  }
});

router.get("/users", async (req, res) => {
  try {

    const [users] = await db.query(`
      SELECT
        user_id,
        full_name,
        email,
        created_at
      FROM Users
      ORDER BY created_at DESC
    `);

    res.json(users);

  } catch (error) {

    res.status(500).json({
      message: "Failed to fetch users",
      error: error.message
    });

  }
});

router.get("/listings", async (req, res) => {
  try {

    const [listings] = await db.query(`
      SELECT
        bl.listing_id,
        b.title,
        a.author_name,
        u.full_name AS seller_name,
        bl.selling_price,
        bl.status
      FROM Book_Listings bl
      JOIN Books b ON bl.book_id = b.book_id
      JOIN Authors a ON b.author_id = a.author_id
      JOIN Users u ON bl.seller_id = u.user_id
      ORDER BY bl.created_at DESC
    `);

    res.json(listings);

  } catch (error) {

    res.status(500).json({
      message: "Failed to fetch listings",
      error: error.message
    });

  }
});

router.get("/reports", async (req, res) => {
  try {

    const [reports] = await db.query(`
      SELECT
        r.report_id,
        u.full_name AS reported_by_name,
        b.title AS book_title,
        r.reason,
        r.status,
        r.created_at
      FROM Reports r
      LEFT JOIN Users u
        ON r.reported_by = u.user_id
      LEFT JOIN Book_Listings bl
        ON r.listing_id = bl.listing_id
      LEFT JOIN Books b
        ON bl.book_id = b.book_id
      ORDER BY r.created_at DESC
    `);

    res.json(reports);

  } catch (error) {

    res.status(500).json({
      message: "Failed to fetch reports",
      error: error.message
    });

  }
});

router.get("/stats", async (req, res) => {
  try {
    const [[users]] = await db.query(
      "SELECT COUNT(*) AS totalUsers FROM Users"
    );

    const [[books]] = await db.query(
      "SELECT COUNT(*) AS totalBooks FROM Book_Listings"
    );

    const [[orders]] = await db.query(
      "SELECT COUNT(*) AS totalOrders FROM Orders"
    );

    const [[reports]] = await db.query(
      "SELECT COUNT(*) AS totalReports FROM Reports"
    );

    res.json({
      totalUsers: users.totalUsers,
      totalBooks: books.totalBooks,
      totalOrders: orders.totalOrders,
      totalReports: reports.totalReports
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

router.get("/recent-users", async (req, res) => {
  try {

    const [rows] = await db.query(`
      SELECT
      user_id,
      full_name,
      email,
      created_at
      FROM Users
      ORDER BY created_at DESC
      LIMIT 5
    `);

    res.json(rows);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});


router.get("/activity", async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT
        activity_id,
        activity_type,
        description,
        created_at
      FROM Activity_Log
      ORDER BY created_at DESC
      LIMIT 20
    `);

    res.json(rows);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to fetch activity."
    });
  }
});

module.exports = router;