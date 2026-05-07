const express = require("express");
const router = express.Router();

// Simple test API
router.get("/", (req, res) => {
    res.json({
        message: "Your AI Assistant Backend Base is Working!"
    });
});

module.exports = router;
