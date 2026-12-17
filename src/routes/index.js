const express = require("express");
const router = express.Router();

const authRoutes = require("./authRoutes");
const exitResponseRoutes = require("./exitResponseRoutes");
const resignationRoutes = require("./resignationRoutes");
const adminRoutes = require("./admin/index");
const hrRoutes = require("./hr/index");

router.use("/auth", authRoutes);
router.use("/user", exitResponseRoutes);
router.use("/resignations", resignationRoutes);
router.use("/admin", adminRoutes);
router.use("/hr",hrRoutes);

module.exports = router;
