
const Resignation = require("../models/Resignation");
const ExitResponse = require("../models/ExitResponse");

const getHRDashboardStats = async (req, res) => {
  try {
    const [
      totalResignations,
      pendingResignations,
      approvedResignations,
      rejectedResignations,
      totalExitResponses,
    ] = await Promise.all([
      Resignation.countDocuments(),
      Resignation.countDocuments({ status: "pending" }),
      Resignation.countDocuments({ status: "approved" }),
      Resignation.countDocuments({ status: "rejected" }),
      ExitResponse.countDocuments(),
    ]);

    return res.status(200).json({
      success: true,
      data: {
        totalResignations,
        pendingResignations,
        approvedResignations,
        rejectedResignations,
        totalExitResponses,
      },
    });
  } catch (error) {
    console.error("HR dashboard stats error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch HR dashboard statistics",
    });
  }
};

module.exports = { getHRDashboardStats };
