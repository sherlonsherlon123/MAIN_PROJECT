const mongoose = require("mongoose");

const marksSchema = new mongoose.Schema(
    {
        student: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        subject: {
            type: String,
            required: true,
        },
        score: {
            type: Number,
            required: true,
        },
        maxScore: {
            type: Number,
            required: true,
        },
        teacher: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        examDate: {
            type: Date,
            default: Date.now,
        },
        semester: {
            type: String,
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Marks", marksSchema);
