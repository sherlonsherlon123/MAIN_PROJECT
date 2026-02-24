const mongoose = require("mongoose");

const resourceSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
        },
        description: {
            type: String,
        },
        url: {
            type: String, // Link to file or external resource
            required: true,
        },
        subject: {
            type: String,
            required: true,
        },
        teacher: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        category: {
            type: String,
            enum: ["Notes", "Assignment", "Video", "Presentation", "Other"],
            default: "Notes",
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Resource", resourceSchema);
