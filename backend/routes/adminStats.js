const express = require("express");
const User = require("../models/User");
const router = express.Router();

router.get("/total-students", async (req,res)=>{
  const count = await User.countDocuments({ role: "User" });
  res.json({ total: count });
});

router.get("/top-performers", async (req,res)=>{
  const users = await User.find({ role:"User" });

  const ranked = users.map(u=>{
    const totalMarks = u.scores.reduce((a,b)=>a+b.marks,0);
    const totalPossible = u.scores.reduce((a,b)=>a+b.total,0);
    const percent = totalPossible ? Math.round((totalMarks/totalPossible)*100) : 0;
    return { name:u.name, percent };
  })
  .sort((a,b)=>b.percent - a.percent)
  .slice(0,5);

  res.json(ranked);
});

module.exports = router;
