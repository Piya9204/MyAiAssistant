const express = require("express");
const router = express.Router();
const { createUser, getProfile, updateProfile } = require("../controllers/userController");
const authMiddleware = require("../middleware/authMiddleware");

// Public route: Create user (usually not needed since we have register)
router.post("/create", createUser);

// Protected routes: Require authentication
router.get("/profile", authMiddleware, getProfile);
router.put("/profile", authMiddleware, updateProfile);

module.exports = router;
