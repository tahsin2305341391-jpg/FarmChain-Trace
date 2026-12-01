

const express = require("express");
const router = express.Router();

const { loginUser } = require("../controllers/authController");
const authenticateToken = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// Public login
router.post("/login", loginUser);

// Authenticated profile
router.get("/me", authenticateToken, (req, res) => {
  res.status(200).json({
    success: true,
    message: "Authenticated user information",
    user: req.user,
  });
});

// Farmer-only test route
router.get(
  "/farmer-test",
  authenticateToken,
  authorizeRoles("Farmer"),
  (req, res) => {
    res.status(200).json({
      success: true,
      message: "Farmer access granted",
      role: req.user.role,
    });
  }
);

module.exports = router;
