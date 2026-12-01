

const express = require("express");
const router = express.Router();

const authenticateToken = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const {
  createBatch,
  trackBatch,
} = require("../controllers/batchController");

// Farmer-only batch registration
router.post(
  "/",
  authenticateToken,
  authorizeRoles("Farmer"),
  createBatch
);

// Public batch tracking
router.get(
  "/track/:publicId",
  trackBatch
);

module.exports = router;
