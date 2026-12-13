
const User = require("../models/UserModel");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");

const createHR = async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: "Name and email are required",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "A user with this email already exists",
      });
    }

    // Generate a temporary password
    const temporaryPassword = crypto.randomBytes(9).toString("base64url");

    const hashedPassword = await bcrypt.hash(temporaryPassword, 10);

    const hrUser = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      role: "hr",
      mustChangePassword: true,
    });

    return res.status(201).json({
      success: true,
      message: "HR account created successfully",
      data: {
        id: hrUser._id,
        name: hrUser.name,
        email: hrUser.email,
        role: hrUser.role,
        temporaryPassword,
        mustChangePassword: true,
      },
    });
  } catch (error) {
    console.error("Create HR error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create HR account",
    });
  }
};

module.exports = { createHR };
