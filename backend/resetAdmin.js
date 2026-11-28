const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const User = require("./models/User");

mongoose.connect(process.env.MONGO_URI)
.then(async () => {

  const hash = await bcrypt.hash("admin123", 10);

  await User.updateOne(
    { email: "admin@drs.com" },
    { $set: { password: hash, role: "Admin" } }
  );

  console.log("Admin password reset successful");
  process.exit();
})
.catch(err => console.log(err));
