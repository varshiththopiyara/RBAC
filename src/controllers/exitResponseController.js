const ExitResponse = require("../models/ExitResponse");
const Resignation = require("../models/Resignation");
const UserModel = require("../models/UserModel");

const submitExitResponse = async (req, res) => {
  try {
    const { responses, resignationId } = req.body;

    // Validate request body
    if (!resignationId || !Array.isArray(responses) || responses.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Resignation ID and questionnaire responses are required",
      });
    }

    // Find the employee's own resignation
    const resignation = await Resignation.findOne({
      _id: resignationId,
      employee: req.user._id,
      status: "approved",
      finalExitDate: { $ne: null },
    });

    if (!resignation) {
      return res.status(403).json({
        success: false,
        message:
          "Questionnaire is available only for approved resignations with a confirmed final exit date",
      });
    }

    // Validate individual responses
    const validResponses = responses.every(
      (item) =>
        item.questionText &&
        typeof item.questionText === "string" &&
        item.questionText.trim() &&
        typeof item.response === "string" &&
        item.response.trim(),
    );

    if (!validResponses) {
      return res.status(400).json({
        success: false,
        message: "Every question must have a valid response",
      });
    }

    // Save questionnaire responses
    const savedResponse = await ExitResponse.create({
      employeeId: req.user._id,
      resignationId,
      responses: responses.map((item) => ({
        questionText: item.questionText.trim(),
        response: item.response.trim(),
      })),
    });

    return res.status(201).json({
      success: true,
      message: "Exit questionnaire submitted successfully",
      data: savedResponse,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "You have already submitted this exit questionnaire",
      });
    }

    console.error("Exit questionnaire error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to submit exit questionnaire",
    });
  }
};

const getAllExitResponses = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = "" } = req.query;
    //validate pagination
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
        message: "Page must be at least 1 or between 1 and 100",
      });
    }
    const skip = (currentPage - 1) * pageSize;
    //search by employee or email
    const filter = {};
    if (search.trim()) {
      const searchRegex = new RegExp(
        search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
        "i",
      );
      const matchingUsers = await UserModel.find({
        $or: [{ name: searchRegex }, { email: searchRegex }],
      }).select("_id");
      filter.employeeId = {
        $in: matchingUsers.map((user) => user._id),
      };
    }
    const [responses, totalRecords] = await Promise.all([
      ExitResponse.find(filter)
        .populate("employeeId", "name email")
        .populate("resignationId", "status proposedExitDate finalExitDate")
        .sort({ submittedAt: -1 })
        .skip(skip)
        .limit(pageSize),
      ExitResponse.countDocuments(filter),
    ]);
    const totalPages = Math.ceil(totalRecords / pageSize);
    return res.status(200).json({
      success: true,
      count: responses.length,
      data: responses,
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
    console.error("Fetch exit responses error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch exit questionnaire responses",
    });
  }
};

module.exports = { submitExitResponse, getAllExitResponses };
