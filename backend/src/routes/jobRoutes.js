const express = require("express");

const router = express.Router();

const authenticate = require("../middleware/authMiddleware");

const {
    createJob,
    getJobs
} = require("../controllers/jobController");

router.post("/", authenticate, createJob);

router.get("/", authenticate, getJobs);

module.exports = router;