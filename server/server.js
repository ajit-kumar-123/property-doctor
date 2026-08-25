import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

import propertyRoutes from "./routes/propertyRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 5000;

// ==============================
// MIDDLEWARE
// ==============================

app.use(cors());
app.use(express.json());

// ==============================
// ROUTES
// ==============================

app.use("/api/properties", propertyRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);

// ==============================
// MONGODB CONNECTION
// ==============================

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully ✅");
  })
  .catch((error) => {
    console.error("MongoDB connection failed ❌");
    console.error(error.message);
  });

// ==============================
// HOME ROUTE
// ==============================

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Property Doctor API is running 🚀",
  });
});

// ==============================
// TEST API
// ==============================

app.get("/api/test", (req, res) => {
  res.json({
    success: true,
    message: "Backend connection successful!",
  });
});

// ==============================
// START SERVER
// ==============================

app.listen(PORT, () => {
  console.log(
    `Property Doctor server running on http://localhost:${PORT}`
  );
});