const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    // Common fields
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ["admin", "teacher", "student"],
      required: true,
    },

    // Student specific
    registerNumber: {
      type: String,
      unique: true,
      sparse: true, // allows null for teachers/admin
    },

    // Teacher specific
    teacherId: {
      type: String,
      unique: true,
      sparse: true, // allows null for students/admin
    },

    // Admin approval status
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },

    // Audit / tracking
    approvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    approvedAt: {
      type: Date,
      default: null,
    },
    // New fields
    className: {
      type: String,
      trim: true,
    },
    phone: {
      type: String,
      trim: true,
    },
    semester: {
      type: Number,
      default: 1,
    },
    assignedClasses: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
