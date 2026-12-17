const express = require("express");
const router = express.Router();

const hrDashboardRoutes = require("../hrDashboardRoutes");
const exitResponseRoutes = require("../adminExitResponseRoutes");

router.use("/dashboard", hrDashboardRoutes);
router.use("/", exitResponseRoutes);

module.exports = router;
