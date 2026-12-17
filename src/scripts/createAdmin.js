require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/UserModel");
const dns = require("node:dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("connected to MongoDB");
const admin = await User.findOne({
  email: "admin@rbac.com",
});

console.log("Admin found:", !!admin);

// if (admin) {
  // console.log("Admin email:", admin.email);
  // console.log("Admin role:", admin.role);
  // console.log("Admin active:", admin.isActive);
// }
    const existingAdmin = await User.findOne({ email: "admin@rbac.com" });
    if (existingAdmin) {
      console.log("admin account already exists");
      return;
    }
    const hashedPassword = await bcrypt.hash("Admin@123", 10);
    await User.create({
      name: "System Admin",
      email: "admin@rbac.com",
      password: hashedPassword,
      role: "admin",
      isActive: true,
    });
    console.log("admin account created successfully");
  } catch (error) {
    console.error("Admin creation failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};
createAdmin();
