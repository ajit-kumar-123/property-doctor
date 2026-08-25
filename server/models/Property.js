import mongoose from "mongoose";

const propertySchema = new mongoose.Schema(
  {
    // ==============================
    // PROPERTY DETAILS
    // ==============================

    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    location: {
      type: String,
      required: true,
      trim: true,
    },

    propertyType: {
      type: String,
      required: true,
      enum: [
        "Apartment",
        "Villa",
        "Plot",
        "Commercial",
        "Independent House",
        "Penthouse",
      ],
    },

    purpose: {
      type: String,
      required: true,
      enum: ["Sale", "Rent"],
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    bedrooms: {
      type: Number,
      default: 0,
      min: 0,
    },

    bathrooms: {
      type: Number,
      default: 0,
      min: 0,
    },

    area: {
      type: String,
      required: true,
      trim: true,
    },

    images: {
      type: [String],
      default: [],
    },

    // ==============================
    // PROPERTY OWNER / BROKER
    // ==============================

    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false,
    },

    ownerName: {
      type: String,
      required: true,
      trim: true,
    },

    ownerPhone: {
      type: String,
      required: true,
      trim: true,
    },

    ownerEmail: {
      type: String,
      default: "",
      trim: true,
      lowercase: true,
    },

    // ==============================
    // ADMIN APPROVAL
    // ==============================

    status: {
      type: String,
      enum: [
        "pending",
        "approved",
        "rejected",
      ],
      default: "pending",
    },

    rejectionReason: {
      type: String,
      default: "",
      trim: true,
    },

    verified: {
      type: Boolean,
      default: false,
    },

    featured: {
      type: Boolean,
      default: false,
    },

    // ==============================
    // LISTING STATUS
    // ==============================

    listingStatus: {
      type: String,
      enum: [
        "available",
        "sold",
        "rented",
      ],
      default: "available",
    },
  },
  {
    timestamps: true,
  }
);

const Property = mongoose.model(
  "Property",
  propertySchema
);

export default Property;