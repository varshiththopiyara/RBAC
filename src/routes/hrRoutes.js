
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/rolesMiddleware");

const { createHR } = require("../controllers/hrController");

router.post(
  "/create",
  authMiddleware,
  roleMiddleware("admin"),
  createHR
);

module.exports = router;
