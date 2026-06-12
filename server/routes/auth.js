// Import Express for routing.
const express = require('express');
// Import bcrypt for password hashing.
const bcrypt = require('bcryptjs');
// Import JWT for token creation.
const jwt = require('jsonwebtoken');
// Import database connection pool.
const db = require('../config/db');

// Create a router instance for auth routes.
const router = express.Router();

// Handle user registration.
router.post('/register', async (req, res) => {
  // Wrap logic in try/catch for error handling.
  try {
    // Read expected fields from request body.
    const { name, email, password, role } = req.body;

    // Validate required fields.
    if (!name || !email || !password) {
      // Return 400 if any required field is missing.
      return res.status(400).json({ message: 'Name, email, password required' });
    }

    // Check if the email already exists.
    const [existing] = await db.query('SELECT id FROM users WHERE email = ?', [email]);
    // If a record exists, reject the request.
    if (existing.length > 0) {
      return res.status(409).json({ message: 'Email already registered' });
    }

    // Hash the plaintext password.
    const passwordHash = await bcrypt.hash(password, 10);
    // Use provided role or default to buyer.
    const userRole = role || 'buyer';

    // Insert the new user into the database.
    const [result] = await db.query(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      [name, email, passwordHash, userRole]
    );

    // Create a JWT for the new user.
    const token = jwt.sign({ id: result.insertId, role: userRole }, process.env.JWT_SECRET, {
      // Set token expiration.
      expiresIn: '7d',
    });

    // Return the token to the client.
    return res.status(201).json({ token });
  } catch (error) {
    // Return 500 on unexpected errors.
    return res.status(500).json({ message: 'Register failed', error: error.message });
  }
});

// Handle user login.
router.post('/login', async (req, res) => {
  // Wrap logic in try/catch for error handling.
  try {
    // Read login fields from request body.
    const { email, password } = req.body;

    // Validate required fields.
    if (!email || !password) {
      // Return 400 if any required field is missing.
      return res.status(400).json({ message: 'Email and password required' });
    }

    // Fetch the user record by email.
    const [rows] = await db.query(
      'SELECT id, name, email, password, role FROM users WHERE email = ?',
      [email]
    );

    // Reject if the user does not exist.
    if (rows.length === 0) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Use the first matching user row.
    const user = rows[0];
    // Compare the provided password to the stored hash.
    const match = await bcrypt.compare(password, user.password);

    // Reject if the password does not match.
    if (!match) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Create a JWT for the authenticated user.
    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, {
      // Set token expiration.
      expiresIn: '7d',
    });

    // Return token and user profile data.
    return res.json({
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    });
  } catch (error) {
    // Return 500 on unexpected errors.
    return res.status(500).json({ message: 'Login failed', error: error.message });
  }
});

// Export the router to be mounted by the app.
module.exports = router;