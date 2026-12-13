
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/rolesMiddleware");
const passwordChangeMiddleware = require("../middlewares/passwordChangeMiddleware");

const {
  getAllExitResponses,
} = require("../controllers/exitResponseController");

router.get(
  "/exit_responses",
  authMiddleware,
passwordChangeMiddleware,
  roleMiddleware("hr"),
  getAllExitResponses
);

module.exports = router;
