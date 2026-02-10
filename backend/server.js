/**
 * FloorPlan AI Backend Server
 * ---------------------------
 * Express + MongoDB (Mongoose)
 */

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");
const fs = require("fs");

// -----------------------------
// Load environment variables
// -----------------------------
const envPath = path.join(__dirname, ".env");

if (!fs.existsSync(envPath)) {
  console.error("❌ .env file not found in backend folder");
  process.exit(1);
}

require("dotenv").config({ path: envPath });

// -----------------------------
// Validate required ENV vars
// -----------------------------
if (!process.env.MONGO_URI) {
  console.error("❌ MONGO_URI is undefined. Check your .env file.");
  process.exit(1);
}

const PORT = process.env.PORT || 5000;

// -----------------------------
// App initialization
// -----------------------------
const app = express();

// -----------------------------
// Global Middleware
// -----------------------------
app.use(cors());
app.use(express.json());

// -----------------------------
// MongoDB connection
// -----------------------------
(async () => {
  try {
    console.log("🔌 Connecting to MongoDB...");
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connected successfully");
  } catch (error) {
    console.error("❌ MongoDB connection failed:");
    console.error(error.message);
    process.exit(1);
  }
})();

// -----------------------------
// Routes
// -----------------------------
const planRoutes = require("./routes/plans");

app.get("/", (req, res) => {
  res.send("FloorPlan AI Backend with MongoDB is running");
});

app.use("/api/plans", planRoutes);

// -----------------------------
// Server start
// -----------------------------
app.listen(PORT, () => {
  console.log(`🚀 Backend server running at http://localhost:${PORT}`);
});

// -----------------------------
// Graceful shutdown
// -----------------------------
process.on("SIGINT", async () => {
  console.log("\n🛑 Shutting down server...");
  await mongoose.connection.close();
  console.log("🧹 MongoDB connection closed");
  process.exit(0);
});
