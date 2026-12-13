
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/rolesMiddleware");
const passwordChangeMiddleware = require("../middlewares/passwordChangeMiddleware");

const {
  getHRDashboardStats,
} = require("../controllers/hrDashboardController");

router.get(
  "/stats",
  authMiddleware,
  passwordChangeMiddleware,
  roleMiddleware("hr"),
  getHRDashboardStats
);

module.exports = router;
