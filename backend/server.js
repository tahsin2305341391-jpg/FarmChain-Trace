
const express = require("express");
const path = require("path");

require("dotenv").config({
  path: path.resolve(__dirname, "../.env"),
});

const app = express();
const PORT = process.env.PORT || 5000;

const userRoutes = require("./routes/userRoutes");
const authRoutes = require("./routes/authRoutes");
const batchRoutes = require("./routes/batchRoutes");
const verificationRoutes = require("./routes/verificationRoutes");
const transferRoutes = require("./routes/transferRoutes");

app.use(express.json());

// Welcome route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to FarmChain Trace API",
    status: "Server is running",
  });
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "FarmChain Trace Backend is healthy",
  });
});

// User registration
app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/batches", batchRoutes);
app.use("/api/verification", verificationRoutes);
app.use("/api/transfers", transferRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

app.listen(PORT, () => {
  console.log(`FarmChain Trace Server running on port ${PORT}`);
});