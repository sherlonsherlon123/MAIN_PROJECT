const mongoose = require("mongoose");

const activitySchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        action: {
            type: String, // e.g., "Updated Marks", "Recorded Attendance", "Posted Notice"
            required: true,
        },
        details: {
            type: String, // e.g., "Updated marks for John Doe in Mathematics"
        },
        targetType: {
            type: String, // e.g., "Student", "Resource", "Notice"
        },
        role: {
            type: String, // Role of the person who did the action
            required: true,
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Activity", activitySchema);
