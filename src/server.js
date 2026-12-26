const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");
const app = express();
app.use(express.json());
const corsOptions = {
  origin: [
    "http://localhost:5176",
    "https://x24fc030-5716.inc1.devtunnels.ms",
    "https://x24fc030-8080.inc1.devtunnels.ms",
    "https://rbac-vqqy.onrender.com",
    "https://rbac-weld-tau.vercel.app",
    "http://localhost:5173",
  ],
};
app.use(cors(corsOptions));

const routes = require("./routes");
app.use("/api", routes);
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: `Exit managemnet is running successfully`,
  });
});
const startServer = async () => {
  try {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
