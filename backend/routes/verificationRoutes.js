
const express = require("express");
const router = express.Router();

const { verifyBatch } = require("../controllers/verificationController");

// Public batch integrity verification
router.get("/:publicId", verifyBatch);

module.exports = router;
