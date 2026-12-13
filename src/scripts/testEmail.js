
require("dotenv").config();

const sendEmail = require("../services/emailService");

const testEmail = async () => {
  try {
    await sendEmail({
      to: process.env.EMAIL_USER,
      subject: "RBAC Email Service Test",
      text: "Congratulations! Your Node.js backend can send emails using Nodemailer.",
      html: `
        <h2>RBAC Email Test</h2>
        <p>Your Nodemailer email service is working successfully!</p>
      `,
    });

    console.log("Test email completed successfully");
  } catch (error) {
    console.error("Test email failed:", error.message);
  }
};

testEmail();
