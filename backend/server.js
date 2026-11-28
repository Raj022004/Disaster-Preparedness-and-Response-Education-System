require("dotenv").config();   // MUST be first

const express = require("express");
const cors = require("cors");
const path = require("path");

const connectDB = require("./config/db");

// ✅ CREATE APP FIRST
const app = express();

// 🛢 DB Connection
connectDB();

// 🌐 Middleware
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 📁 Static uploads
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

// ✅ ROUTES (AFTER app is created)
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/modules", require("./routes/moduleRoutes"));
app.use("/api/drill", require("./routes/drillRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));
app.use("/api/scores", require("./routes/scoreRoutes"));
app.use("/api/admin", require("./routes/adminStats"));

// 🤖 CHATBOT ROUTE (ADD HERE)
const chatRoutes = require("./routes/chatRoutes");
app.use("/api/chat", chatRoutes);

// 🏠 Test route
app.get("/", (req, res) => {
  res.send("Backend is running...");
});

// 🚀 Server Start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log("Server running on port " + PORT));