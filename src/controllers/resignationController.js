const Resignation = require("../models/Resignation");
const ExitResponse = require("../models/ExitResponse");
const { isNationalHoliday } = require("../services/holidayService");
const sendEmail = require("../services/emailService");
const userModel = require("../models/UserModel");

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
      status: { $in: ["pending", "approved"] },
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
    const exitResponses = await ExitResponse.find({
      employeeId: req.user._id,
    }).select("resignationId");
    const submittedIds = new Set(
      exitResponses.map((item) => item.resignationId.toString()),
    );
    const resignationsWithStatus = resignation.map((item) => ({
      ...item.toObject(),
      questionnaireSubmitted: submittedIds.has(item._id.toString()),
    }));
    return res.status(200).json({
      success: true,
      count: resignationsWithStatus.length,
      message: "Resignation requests fetched successfully",
      resignations: resignationsWithStatus,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Failed to fetch resignation request" });
  }
};
const getAllResignations = async (req, res) => {
  try {
    const { status = "all", search = "", page = 1, limit = 10 } = req.query;
    const allowedStatus = ["all", "pending", "approved", "rejected"];
    if (!allowedStatus.includes(status.toLowerCase())) {
      return res.status(400).json({
        success: false,
        message: "Invalid status filter",
      });
    }
    //validate pagination parametrs
    const currentPage = Number(page);
    const pageSize = Number(limit);
    if (
      !Number.isInteger(currentPage) ||
      !Number.isInteger(pageSize) ||
      currentPage < 1 ||
      pageSize < 1 ||
      pageSize > 100
    ) {
      return res.status(400).json({
        success: false,
        message: "Page must be atleast 1 and limit must be between  1 and 100",
      });
    }
    const skip = (currentPage - 1) * pageSize;
    const filter = {};
    if (status.toLowerCase() !== "all") {
      filter.status = status.toLowerCase();
    }
    //search employee name,email,resignation reason
    if (search.trim()) {
      const searchRegex = new RegExp(
        search.trim.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
        "i",
      );

      const matchingUsers = await userModel
        .find({
          $or: [{ name: searchRegex }, { email: searchRegex }],
        })
        .select("_id");
      const employeeIds = matchingUsers.map((user) => user._id);
      filter.$or = [{ reason: searchRegex }, { employee: { $in: employeeIds } }];
    }
    //fetch filtered resignations and tab counts
   const [
  resignations,
  totalRecords,
  total,
  pending,
  rejected,
  approved,
] = await Promise.all([
  Resignation.find(filter)
    .populate("employee", "name email role")
    .populate("reviewedBy", "name email")
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(pageSize),

  Resignation.countDocuments(filter),
  Resignation.countDocuments(),
  Resignation.countDocuments({ status: "pending" }),
  Resignation.countDocuments({ status: "rejected" }),
  Resignation.countDocuments({ status: "approved" }),
]);
    const totalPages = Math.ceil(totalRecords / pageSize);
    // const resignations = await Resignation.find()
    //   .populate("employee", "name email role")
    //   .populate("reviewedBy", "name email")
    //   .sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      count: resignations.length,
      statuscounts: {
        all: total,
        pending,
        rejected,
        approved,
      },
      message: "All resignation requests fetched successfully",
      resignations,
      Pagination: {
        currentPage,
        limit: pageSize,
        totalRecords,
        totalPages,
        hasNextPage: currentPage < totalPages,
        hasPreviousPage: currentPage > 1,         
      },
    });
  } catch (error) {
    console.log(error, "ereoror");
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
    const resignation = await Resignation.findById(req.params.id).populate(
      "employee",
      "name email",
    );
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
