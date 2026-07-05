const express = require("express");

const router = express.Router();

const authenticate = require("../middleware/authMiddleware");

const {
    createQueue,
    getQueues
} = require("../controllers/queueController");

router.post("/", authenticate, createQueue);
router.get("/", authenticate, getQueues);

module.exports = router;