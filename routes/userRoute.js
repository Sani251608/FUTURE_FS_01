/*const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Contact form route
router.post("/contact", (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const query = "INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)";
  db.query(query, [name, email, message], (err, result) => {
    if (err) {
      console.error("Error saving contact:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.status(200).json({ success: "Message saved successfully!" });
  });
});

module.exports = router;*/
const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Contact form route (no email)
router.post("/contact", (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Name, email, and message are required" });
  }

  const query = "INSERT INTO messages (name, email, subject, message) VALUES (?, ?, ?, ?)";
  db.query(query, [name, email, subject, message], (err, result) => {
    if (err) {
      console.error("❌ Error saving message:", err);
      return res.status(500).json({ error: "Database error" });
    }

    //  save to database
    res.status(200).json({ success: "Your message has been sent!" });
  });
});

module.exports = router;
