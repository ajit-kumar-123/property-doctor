import express from "express";
import mongoose from "mongoose";
import Property from "../models/Property.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// ==========================================
// PUBLIC: APPROVED + AVAILABLE PROPERTIES
// ==========================================

router.get("/", async (req, res) => {
  try {
    const properties = await Property.find({
      status: "approved",
      listingStatus: "available",
    }).sort({ createdAt: -1 });

    res.json({
      success: true,
      properties,
    });
  } catch (error) {
    console.error("Fetch public properties error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch properties",
    });
  }
});

// ==========================================
// MY PROPERTIES
// Logged-in broker / dealer / owner
// ==========================================

router.get("/my", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.userId;

    const properties = await Property.find({
      ownerId: userId,
    }).sort({ createdAt: -1 });

    const stats = {
      total: properties.length,

      pending: properties.filter(
        (property) => property.status === "pending"
      ).length,

      approved: properties.filter(
        (property) => property.status === "approved"
      ).length,

      rejected: properties.filter(
        (property) => property.status === "rejected"
      ).length,

      sold: properties.filter(
        (property) => property.listingStatus === "sold"
      ).length,

      rented: properties.filter(
        (property) => property.listingStatus === "rented"
      ).length,
    };

    res.json({
      success: true,
      properties,
      stats,
    });
  } catch (error) {
    console.error("Fetch my properties error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch your properties",
    });
  }
});

// ==========================================
// ADD PROPERTY
// Logged-in user only
// ==========================================

router.post("/", authMiddleware, async (req, res) => {
  try {
    const {
      title,
      description,
      location,
      propertyType,
      purpose,
      price,
      bedrooms,
      bathrooms,
      area,
      images,
      ownerName,
      ownerPhone,
      ownerEmail,
    } = req.body;

    if (
      !title ||
      !description ||
      !location ||
      !propertyType ||
      !purpose ||
      price === undefined ||
      !area ||
      !ownerName ||
      !ownerPhone
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields",
      });
    }

    const property = await Property.create({
      title: title.trim(),
      description: description.trim(),
      location: location.trim(),

      propertyType,
      purpose,

      price: Number(price),
      bedrooms: Number(bedrooms) || 0,
      bathrooms: Number(bathrooms) || 0,

      area: area.trim(),

      images: Array.isArray(images)
        ? images
        : [],

      ownerId: new mongoose.Types.ObjectId(
        req.user.userId
      ),

      ownerName: ownerName.trim(),
      ownerPhone: ownerPhone.trim(),
      ownerEmail: ownerEmail
        ? ownerEmail.trim().toLowerCase()
        : "",

      // New property always needs admin approval
      status: "pending",

      listingStatus: "available",

      verified: false,
      featured: false,
    });

    res.status(201).json({
      success: true,
      message:
        "Property submitted successfully. Waiting for admin approval.",
      property,
    });
  } catch (error) {
    console.error("Add property error:", error);

    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

export default router;