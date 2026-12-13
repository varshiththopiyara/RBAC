const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/authMiddleware");
const {
  registerUser,
  loginUser,
  changePassword,
} = require("../controllers/authController");
router.post("/register", registerUser);
router.post("/login", loginUser);
router.patch("/change-password", authMiddleware, changePassword);
module.exports = router;
