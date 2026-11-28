const express = require("express");
const Score = require("../models/Score");
const jwt = require("jsonwebtoken");
const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ message: "No token" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const { moduleId, score, total } = req.body;

    const saved = await Score.create({
      userId: decoded.id,
      moduleId,
      score,
      total
    });

    res.json(saved);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Saving failed" });
  }
});

module.exports = router;
