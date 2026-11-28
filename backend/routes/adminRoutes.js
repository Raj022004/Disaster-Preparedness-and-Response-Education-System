const express = require("express");
const User = require("../models/User");

const router = express.Router();

// 📊 Total Students Count
router.get("/total-students", async (req, res) => {
  try {
    const count = await User.countDocuments({ role: "User" });
    res.json({ total: count });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// 🏆 Top Performers (temporary dummy logic)
router.get("/top-performers", async (req, res) => {
  try {
    const users = await User.find({ role: "User" }).limit(5);

    const toppers = users.map((u) => ({
      name: u.name,
      score: Math.floor(Math.random() * 10) + 90   // 90–99%
    }));

    res.json(toppers);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
