const express = require("express");
const router = express.Router();

const hrRoutes = require("../hrRoutes");

router.use("/hr", hrRoutes);

module.exports = router;
