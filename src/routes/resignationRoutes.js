const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/rolesMiddleware");
const passwordChangeMiddleware = require("../middlewares/passwordChangeMiddleware");

const { submitResignation,getMyResignation,getAllResignations,reviewResignation } = require("../controllers/resignationController");
//employee can view his resignations and submit the resignation
console.log("Auth:", typeof authMiddleware);
console.log("Role:", typeof roleMiddleware);
console.log("Password:", typeof passwordChangeMiddleware);
console.log("Get all:", typeof getAllResignations);
console.log("Review:", typeof reviewResignation);
router.post("/", authMiddleware, roleMiddleware("employee"), submitResignation);
router.get("/my", authMiddleware, roleMiddleware("employee"), getMyResignation);

// HR and Admin can view all resignation requests
router.get(
  "/",
  authMiddleware,
  passwordChangeMiddleware,
  roleMiddleware("hr", "admin"),
  getAllResignations
);

// HR and Admin can approve or reject resignations
router.patch(
  "/:id/review",
  authMiddleware,
  passwordChangeMiddleware,
  roleMiddleware("hr", "admin"),
  reviewResignation
);
module.exports = router;
