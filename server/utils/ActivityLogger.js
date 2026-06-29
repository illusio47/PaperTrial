const db = require("../config/db");

async function logActivity(userId, type, description) {
  try {
    await db.query(
      `
      INSERT INTO Activity_Log
      (user_id, activity_type, description)
      VALUES (?, ?, ?)
      `,
      [userId, type, description]
    );
  } catch (err) {
    console.error("Activity Log Error:", err);
  }
}

module.exports = logActivity;