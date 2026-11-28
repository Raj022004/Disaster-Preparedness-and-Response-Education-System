const mongoose = require("mongoose");

const moduleSchema = new mongoose.Schema({
  title: String,
  description: String,
  theory: String,
  videoPath: String,   // ✅ MUST match backend
  quiz: [
    {
      q: String,
      a: String,
      b: String,
      c: String,
      answer: String
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model("Module", moduleSchema);
