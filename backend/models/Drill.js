const mongoose=require("mongoose");
module.exports=mongoose.model("Drill",new mongoose.Schema({userId:String,score:Number,date:Date}));