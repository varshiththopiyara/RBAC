
const mongoose = require("mongoose");

const exitResponseSchema = new mongoose.Schema(
  {
    employeeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    resignationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Resignation",
      required: true,
    },
    responses: [
      {
        questionText: {
          type: String,
          required: true,
          trim: true,
        },
        response: {
          type: String,
          required: true,
          trim: true,
        },
      },
    ],
    submittedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

exitResponseSchema.index(
  { employeeId: 1, resignationId: 1 },
  { unique: true }
);

module.exports = mongoose.model("ExitResponse", exitResponseSchema);
