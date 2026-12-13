const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");
const app = express();
app.use(cors());
app.use(express.json());

const authRoutes = require("./routes/authRoutes");
const authMiddleware = require("./middlewares/authMiddleware");
const roleMiddleware = require("./middlewares/rolesMiddleware");
const resignationRoutes = require("./routes/resignationRoutes");
const exitResponseRoutes = require("./routes/exitResponseRoutes");
const adminExitResponseRoutes = require("./routes/adminExitResponseRoutes");
const hrRoutes = require("./routes/hrRoutes");
const hrDashboardRoutes = require("./routes/hrDashboardRoutes");
app.use("/api/auth", authRoutes);
app.get("/api/test/protected", authMiddleware, (req, res) => {
  res.status(200).json({
    success: true,
    message: "JWT authentication successful",
    user: req.user.email,
    role: req.user.role,
  });
});

app.get(
  "/api/test/hr",
  authMiddleware,
  roleMiddleware("hr", "admin"),
  (req, res) => {
    res.json({
      success: true,
      message: "HR/Admin access granted",
    });
  },
);

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: `Exit managemnet is running successfully`,
  });
});
app.use("/api/resignations", resignationRoutes);
app.use("/api/user", exitResponseRoutes);
app.use("/api/admin", adminExitResponseRoutes);
app.use("/api/admin/hr", hrRoutes);
app.use("/api/hr/dashboard", hrDashboardRoutes);
const startServer = async () => {
  try {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
