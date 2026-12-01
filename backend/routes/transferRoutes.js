const express = require("express");
const router = express.Router();

const authenticateToken = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const {
  createTransfer,
  getPendingTransfers,
  acceptTransfer,
  rejectTransfer,
} = require("../controllers/transferController");

// Create transfer: Farmer or Distributor
router.post(
  "/",
  authenticateToken,
  authorizeRoles("Farmer", "Distributor"),
  createTransfer
);

// Recipient's pending transfers
router.get(
  "/pending",
  authenticateToken,
  authorizeRoles("Distributor", "Retailer"),
  getPendingTransfers
);

// Accept transfer
router.post(
  "/:transferId/accept",
  authenticateToken,
  authorizeRoles("Distributor", "Retailer"),
  acceptTransfer
);

// Reject transfer
router.post(
  "/:transferId/reject",
  authenticateToken,
  authorizeRoles("Distributor", "Retailer"),
  rejectTransfer
);

module.exports = router;
