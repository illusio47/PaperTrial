const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');
const logActivity = require("../utils/activityLogger");

const router = express.Router();

/*
|--------------------------------------------------------------------------
| Register User
|--------------------------------------------------------------------------
*/
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, phone, address } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: 'Name, email and password are required',
      });
    }

    // Check if email already exists
    const [existingUser] = await db.query(
      'SELECT user_id FROM Users WHERE email = ?',
      [email]
    );

    if (existingUser.length > 0) {
      return res.status(409).json({
        message: 'Email already registered',
      });
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 10);

    // Insert user
    const [result] = await db.query(
      `INSERT INTO Users
      (full_name, email, password_hash, phone, address)
      VALUES (?, ?, ?, ?, ?)`,
      [
        name,
        email,
        passwordHash,
        phone || null,
        address || null,
      ]
    );
    await logActivity(result.insertId,
    "REGISTER",
    `${name} registered.`);

    // Generate JWT
    const token = jwt.sign(
      {
        id: result.insertId,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: '7d',
      }
    );

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: result.insertId,
        name,
        email,
      },
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: 'Registration failed',
      error: error.message,
    });
  }
});

/*
|--------------------------------------------------------------------------
| Login User
|--------------------------------------------------------------------------
*/
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: 'Email and password are required',
      });
    }

    // Get user
    const [rows] = await db.query(
      `SELECT
    u.user_id,
    u.full_name,
    u.email,
    u.password_hash,
    ar.role_name
FROM Users u
LEFT JOIN User_Admin_Roles uar
    ON u.user_id = uar.user_id
LEFT JOIN Admin_Roles ar
    ON uar.role_id = ar.role_id
WHERE u.email = ?`
,
      [email]
    );

    if (rows.length === 0) {
      return res.status(401).json({
        message: 'Invalid email or password',
      });
    }
    
    const user = rows[0];
    
    // Compare password
    const match = await bcrypt.compare(
      password,
      user.password_hash
    );
    
    if (!match) {
      return res.status(401).json({
        message: 'Invalid email or password',
      });
    }
    await logActivity(user.user_id, "LOGIN", `${user.full_name} logged in.`);

    // Generate JWT
    const token = jwt.sign(
      {
        id: user.user_id,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: '7d',
      }
    );

    // Store JWT in HttpOnly Cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,       // change to true after deploying with HTTPS
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    });

    res.status(200).json({
      message: "Login successful",
      user: {
        id: user.user_id,
        name: user.full_name,
        email: user.email,
        role: user.role_name,
        phone: user.phone,
        profile_image: user.profile_image,
        address: user.address,
      },
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: 'Login failed',
      error: error.message,
    });
  }
});

router.post("/logout", (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: "lax",
    secure: false, // true in production with HTTPS
  });

  res.status(200).json({
    message: "Logged out successfully",
  });
});

/*
|--------------------------------------------------------------------------
| Get Current User
|--------------------------------------------------------------------------
*/
router.get("/me", async (req, res) => {
  try {

    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({
        message: "Not authenticated",
      });
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    const [rows] = await db.query(
      `
      SELECT
        u.user_id,
        u.full_name,
        u.email,
        u.phone,
        u.profile_image,
        u.address,
        ar.role_name
      FROM Users u
      LEFT JOIN User_Admin_Roles uar
        ON u.user_id = uar.user_id
      LEFT JOIN Admin_Roles ar
        ON uar.role_id = ar.role_id
      WHERE u.user_id = ?
      `,
      [decoded.id]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const user = rows[0];

    res.json({
      id: user.user_id,
      name: user.full_name,
      email: user.email,
      phone: user.phone,
      profile_image: user.profile_image,
      address: user.address,
      role: user.role_name,
    });

  } catch (err) {

    return res.status(401).json({
      message: "Invalid token",
    });

  }
});

module.exports = router;