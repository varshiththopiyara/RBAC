const Resignation = require("../models/Resignation");
const { isNationalHoliday } = require("../services/holidayService");
const sendEmail = require("../services/emailService");

const submitResignation = async (req, res) => {
  try {
    const { reason, proposedExitDate } = req.body;
    if (!reason || !proposedExitDate) {
      return res.status(400).json({
        success: false,
        message: "Reason and proposedExitDate are required",
      });
    }
    const exitDate = new Date(proposedExitDate);
    if (Number.isNaN(exitDate.getTime())) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid exit date",
      });
    }
    if (exitDate <= new Date()) {
      return res.status(400).json({
        success: false,
        message: "Proposed exit date must be in future ",
      });
    }
    //check whether the same employee has already a existing exit date
    const existingDate = await Resignation.findOne({
      employee: req.user._id,
      status: "pending",
    });
    if (existingDate) {
      return res.status(409).json({
        success: false,
        message: "You already have a existing resignation request",
      });
    }
    const holiday = await isNationalHoliday(proposedExitDate);
    if (holiday) {
      return res.status(400).json({
        success: false,
        message: `Your proposed exit date ${proposedExitDate} falls on a national holiday`,
      });
    }
    const resignation = await Resignation.create({
      employee: req.user._id,
      reason: reason.trim(),
      proposedExitDate: exitDate,
    });
    return res.status(201).json({
      success: true,
      message: "Resignation request submitted successfully",
      resignation,
    });
  } catch (error) {
    console.error(error.message);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to submit resignation request",
    });
  }
};
const getMyResignation = async (req, res) => {
  try {
    const resignation = await Resignation.find({ employee: req.user._id }).sort(
      { createdAt: -1 },
    );
    if (!resignation || resignation.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No resignation on this employee found",
      });
    }
    return res.status(200).json({
      success: true,
      count: resignation.length,
      message: "Resignation requests fetched successfully",
      resignations: resignation,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Failed to fetch resignation request" });
  }
};
const getAllResignations = async (req, res) => {
  try {
    const resignations = await Resignation.find()
      .populate("employee", "name email role")
      .populate("reviewedBy", "name email")
      .sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      count: resignations.length,
      message: "All resignation requests fetched successfully",
      resignations,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch resignation requests",
    });
  }
};
const reviewResignation = async (req, res) => {
  try {
    const { status, finalExitDate, reviewRemarks } = req.body;
    if (!["approved", "rejected"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "status must be approved or rejected",
      });
    }
    const resignation = await Resignation.findById(req.params.id).populate("employee","name email");
    if (!resignation) {
      return res.status(404).json({
        success: false,
        message: "resignation request not found",
      });
    }
    if (resignation.status !== "pending") {
      return res.status(400).json({
        success: false,
        message: "This resignation is already been reviewed",
      });
    }
    if (status === "approved") {
      if (!finalExitDate) {
        return res.status(400).json({
          success: false,
          message: "Final exit date is required for approval",
        });
      }
      const exitDate = new Date(finalExitDate);
      if (
        Number.isNaN(exitDate.getTime()) ||
        exitDate.toISOString().slice(0, 10) !== finalExitDate
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Please provide the final exit date in the valid YYYY-MM-DD format",
        });
      }
      if (exitDate <= new Date()) {
        return res.status(400).json({
          success: false,
          message: "final exit date must be in the future",
        });
      }
      const holiday = await isNationalHoliday(finalExitDate);
      if (holiday) {
        return res.status(400).json({
          success: false,
          message: `Your final exit date ${finalExitDate} falls on a national holiday`,
        });
      }
      resignation.finalExitDate = exitDate;
    }
    resignation.status = status;
    resignation.reviewedBy = req.user._id;
    resignation.reviewRemarks = reviewRemarks || "";
    await resignation.save();

    try {
      const employeeEmail = resignation.employee.email;

      const subject =
        status === "approved"
          ? "Your Resignation Has Been Approved"
          : "Your Resignation Has Been Rejected";

      const text =
        status === "approved"
          ? `Hello ${resignation.employee.name},

Your resignation has been approved.

Your final exit date is: ${finalExitDate}

HR Remarks: ${reviewRemarks || "No additional remarks"}

Regards,
HR Team`
          : `Hello ${resignation.employee.name},

Your resignation has been rejected.

HR Remarks: ${reviewRemarks || "No additional remarks"}

Please contact HR for further clarification.

Regards,
HR Team`;

      await sendEmail({
        to: employeeEmail,
        subject,
        text,
      });
    } catch (emailError) {
      console.error(
        "Resignation updated, but email notification failed:",
        emailError.message,
      );
    }
    return res.status(200).json({
      success: true,
      message: `Resignation ${status} successfully`,
      resignation,
    });
  } catch (error) {
    console.error("Review resignation error", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to review resignation",
    });
  }
};

module.exports = {
  submitResignation,
  getMyResignation,
  getAllResignations,
  reviewResignation,
};
