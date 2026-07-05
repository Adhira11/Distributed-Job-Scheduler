const express = require("express");

const router = express.Router();

const authenticate = require("../middleware/authMiddleware");

const {
    registerWorker,
    getWorkers,
    heartbeat
} = require("../controllers/workerController");

router.post("/", authenticate, registerWorker);
router.get("/", authenticate, getWorkers);
router.post("/heartbeat", authenticate, heartbeat);

module.exports = router;