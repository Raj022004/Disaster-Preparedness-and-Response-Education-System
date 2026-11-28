const express = require("express");
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Score = require("../models/Score");
const auth = require("../middleware/auth");

const router = express.Router();

/* ================= REGISTER ================= */
router.post("/google-login", async (req, res) => {

  try {

    const { name, email } = req.body;

    let user = await User.findOne({ email });

    // If user does not exist → create
    if (!user) {

      user = await User.create({
        name,
        email,
        password: await bcrypt.hash(
          "google-auth-user",
          10
        ),
        role: "User"
      });

    }

    // UPDATE LAST LOGIN
    user.lastLogin = new Date();

    await user.save();

    // GENERATE JWT TOKEN
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d"
      }
    );

    res.json({
      success: true,
      token,
      role: user.role,
      userId: user._id,
      name: user.name,
      email: user.email
    });

  } catch (error) {

    console.log("GOOGLE LOGIN ERROR:", error);

    res.status(500).json({
      message: "Google Login Failed"
    });

  }

});

/* ================= LOGIN ================= */
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email: email.trim() });
    if (!user)
      return res.status(400).json({ message: "User not found" });

    const match = await bcrypt.compare(password, user.password);
    if (!match)
      return res.status(400).json({ message: "Wrong password" });

    // ✅ UPDATE LAST LOGIN
    user.lastLogin = new Date();
    await user.save();

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      token,
      role: user.role,
      userId: user._id,
      name: user.name,
      email: user.email
    });

  } catch (err) {
    console.log("LOGIN ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});


/* ================= PROFILE ================= */
router.get("/profile", auth, async (req, res) => {
  try {
    const scores = await Score.find({ userId: req.user.id })
      .populate("moduleId", "title")
      .sort({ createdAt: -1 });

    const totalAttempts = scores.length;

    const bestScore = totalAttempts
      ? Math.max(...scores.map(s => s.score))
      : 0;

    const performance = totalAttempts
      ? (
          scores.reduce((acc, s) => acc + (s.score / s.total) * 100, 0) /
          totalAttempts
        ).toFixed(0)
      : 0;

    res.json({
      name: req.user.name,
      email: req.user.email,
      role: req.user.role,
      lastLogin: req.user.lastLogin, 
      totalAttempts,
      bestScore,
      performance,
      quizHistory: scores
    });

  } catch (err) {
    console.log("PROFILE ERROR:", err);
    res.status(500).json({ message: "Profile load failed" });
  }
});


module.exports = router;
