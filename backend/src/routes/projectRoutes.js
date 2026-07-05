const express = require("express");

const router = express.Router();

const authenticate = require("../middleware/authMiddleware");

const {

    createProject,

    getProjects

} = require("../controllers/projectController");

router.post("/", authenticate, createProject);

router.get("/", authenticate, getProjects);

module.exports = router;