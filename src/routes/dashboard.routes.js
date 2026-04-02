const express = require("express");
const router = express.Router();

const authorize = require("../middleware/role.middleware");
const { getSummary } = require("../controllers/dashboard.controller");

router.get("/", authorize(["admin", "analyst", "viewer"]), getSummary);

module.exports = router;