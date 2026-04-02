const express = require("express");
const router = express.Router();
const { createUser, getUsers, updateUser } = require("../controllers/user.controller")
const authorize = require("../middleware/role.middleware");

router.post("/", authorize(["admin"]), createUser);
router.get("/", authorize(["admin"]), getUsers);
router.patch("/:id", authorize(["admin"]), updateUser);

module.exports = router;