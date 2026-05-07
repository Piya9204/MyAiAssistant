const express = require("express");
const router = express.Router();
const { createMemory, getMemories, getDailyEvents } = require("../controllers/memoryController");
const authMiddleware = require("../middleware/authMiddleware");

// All memory routes are protected – memories are private per user
router.post("/", authMiddleware, createMemory);
router.get("/", authMiddleware, getMemories);
router.get("/daily-events", authMiddleware, getDailyEvents);

module.exports = router;

