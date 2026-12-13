const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/rolesMiddleware");
const passwordChangeMiddleware = require("../middlewares/passwordChangeMiddleware");

const { submitExitResponse } = require("../controllers/exitResponseController");
const {
  getAllExitResponses,
} = require("../controllers/exitResponseController");

// Employee submits exit questionnaire
router.post(
  "/responses",
  authMiddleware,
  roleMiddleware("employee"),
  submitExitResponse,
);
router.get(
  "/exit_responses",
  authMiddleware,
  passwordChangeMiddleware,
  roleMiddleware("hr"),
  getAllExitResponses,
);
module.exports = router;
