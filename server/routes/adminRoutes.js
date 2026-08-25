import express from "express";
import Property from "../models/Property.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// ==========================================
// ADMIN CHECK
// ==========================================

const adminOnly = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: "Authentication required",
    });
  }

  if (req.user.role !== "admin") {
    return res.status(403).json({
      success: false,
      message: "Admin access required",
    });
  }

  next();
};

// ==========================================
// GET ALL PROPERTIES
// ==========================================

router.get(
  "/properties",
  authMiddleware,
  adminOnly,
  async (req, res) => {
    try {
      const properties = await Property.find()
        .sort({ createdAt: -1 });

      res.json({
        success: true,
        properties,
      });
    } catch (error) {
      console.error(
        "Admin properties error:",
        error
      );

      res.status(500).json({
        success: false,
        message: "Failed to load properties",
      });
    }
  }
);

// ==========================================
// APPROVE
// ==========================================

router.patch(
  "/properties/:id/approve",
  authMiddleware,
  adminOnly,
  async (req, res) => {
    try {
      const property =
        await Property.findByIdAndUpdate(
          req.params.id,
          {
            status: "approved",
            verified: true,
            rejectionReason: "",
          },
          { new: true }
        );

      if (!property) {
        return res.status(404).json({
          success: false,
          message: "Property not found",
        });
      }

      res.json({
        success: true,
        message: "Property approved successfully",
        property,
      });
    } catch (error) {
      console.error(
        "Approve error:",
        error
      );

      res.status(500).json({
        success: false,
        message: "Failed to approve property",
      });
    }
  }
);

// ==========================================
// REJECT
// ==========================================

router.patch(
  "/properties/:id/reject",
  authMiddleware,
  adminOnly,
  async (req, res) => {
    try {
      const property =
        await Property.findByIdAndUpdate(
          req.params.id,
          {
            status: "rejected",
            verified: false,
            rejectionReason:
              "Property rejected by admin",
          },
          { new: true }
        );

      if (!property) {
        return res.status(404).json({
          success: false,
          message: "Property not found",
        });
      }

      res.json({
        success: true,
        message: "Property rejected successfully",
        property,
      });
    } catch (error) {
      console.error(
        "Reject error:",
        error
      );

      res.status(500).json({
        success: false,
        message: "Failed to reject property",
      });
    }
  }
);

// ==========================================
// DELETE
// ==========================================

router.patch(
  "/properties/:id/delete",
  authMiddleware,
  adminOnly,
  async (req, res) => {
    try {
      const property =
        await Property.findByIdAndDelete(
          req.params.id
        );

      if (!property) {
        return res.status(404).json({
          success: false,
          message: "Property not found",
        });
      }

      res.json({
        success: true,
        message: "Property deleted successfully",
      });
    } catch (error) {
      console.error(
        "Delete error:",
        error
      );

      res.status(500).json({
        success: false,
        message: "Failed to delete property",
      });
    }
  }
);

// ==========================================
// MARK SOLD
// ==========================================

router.patch(
  "/properties/:id/sold",
  authMiddleware,
  adminOnly,
  async (req, res) => {
    try {
      const property =
        await Property.findByIdAndUpdate(
          req.params.id,
          {
            listingStatus: "sold",
          },
          { new: true }
        );

      if (!property) {
        return res.status(404).json({
          success: false,
          message: "Property not found",
        });
      }

      res.json({
        success: true,
        message: "Property marked as sold",
        property,
      });
    } catch (error) {
      console.error(
        "Sold error:",
        error
      );

      res.status(500).json({
        success: false,
        message: "Failed to mark property as sold",
      });
    }
  }
);

export default router;