const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const { handleChat } = require("../controllers/chatController");

// Main chat endpoint for the AI assistant
router.post("/", authMiddleware, handleChat);

module.exports = router;

