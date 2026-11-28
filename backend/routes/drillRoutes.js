const express=require("express");const Drill=require("../models/Drill");const router=express.Router();
router.post("/",async(req,res)=>{const d=await Drill.create(req.body);res.json(d);});
router.get("/:userId",async(req,res)=>{const d=await Drill.find({userId:req.params.userId});res.json(d);});
module.exports=router;