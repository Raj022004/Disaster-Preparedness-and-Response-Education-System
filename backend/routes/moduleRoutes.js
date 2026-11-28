const express = require("express");
const multer = require("multer");
const Module = require("../models/Module");
const path = require("path");
const fs = require("fs");

const router = express.Router(); // ✅ IMPORTANT LINE

// 📁 Upload folder
const uploadDir = path.join(process.cwd(), "uploads", "videos");

// Create folder if not exists
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// 📦 Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) =>
    cb(null, Date.now() + path.extname(file.originalname))
});

const upload = multer({ storage });


// =======================
// 📤 CREATE MODULE
// =======================
router.post("/", upload.single("video"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Video missing" });
    }

    let quiz = [];
    if (req.body.quiz) {
      quiz = typeof req.body.quiz === "string"
        ? JSON.parse(req.body.quiz)
        : req.body.quiz;
    }

    const module = await Module.create({
      title: req.body.title,
      description: req.body.description,
      theory: req.body.theory,
      quiz,
      videoPath: `/uploads/videos/${req.file.filename}`
    });

    res.status(201).json(module);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Upload failed" });
  }
});


// =======================
// 📥 GET ALL MODULES
// =======================
router.get("/", async (req, res) => {
  const modules = await Module.find().sort({ createdAt: -1 });
  res.json(modules);
});


// =======================
// 📥 GET SINGLE MODULE
// =======================
router.get("/:id", async (req, res) => {
  const module = await Module.findById(req.params.id);
  res.json(module);
});


// =======================
// ✏️ UPDATE MODULE (FIXED)
// =======================
router.put("/:id", upload.single("video"), async (req, res) => {
  try {
    let updateData = {
      title: req.body.title,
      description: req.body.description,
      theory: req.body.theory,
    };

    // quiz parse
    if (req.body.quiz) {
      updateData.quiz = typeof req.body.quiz === "string"
        ? JSON.parse(req.body.quiz)
        : req.body.quiz;
    }

    // if new video uploaded
    if (req.file) {
      const oldModule = await Module.findById(req.params.id);

      if (oldModule?.videoPath) {
        const oldPath = path.join(
          process.cwd(),
          oldModule.videoPath.replace(/^\/+/, "")
        );

        if (fs.existsSync(oldPath)) {
          fs.unlinkSync(oldPath); // delete old video
        }
      }

      updateData.videoPath = `/uploads/videos/${req.file.filename}`;
    }

    const updated = await Module.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    res.json(updated);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Update failed" });
  }
});


// =======================
// 🗑 DELETE MODULE
// =======================
router.delete("/:id", async (req, res) => {
  const module = await Module.findById(req.params.id);

  if (module?.videoPath) {
    const filePath = path.join(
      process.cwd(),
      module.videoPath.replace(/^\/+/, "")
    );

    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  }

  await Module.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});


module.exports = router;