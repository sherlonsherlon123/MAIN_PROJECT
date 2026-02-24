const User = require("../models/user");
const Marks = require("../models/marks");
const Attendance = require("../models/attendance");

// Get Student Profile
exports.getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-password");
        if (!user) return res.status(404).json({ message: "User not found" });
        res.json(user);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

// Get Marks
exports.getMarks = async (req, res) => {
    try {
        const marks = await Marks.find({ student: req.user.id }).populate('teacher', 'name');
        res.json(marks);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

// Get Attendance
exports.getAttendance = async (req, res) => {
    try {
        const attendance = await Attendance.find({ student: req.user.id }).sort({ date: -1 });
        res.json(attendance);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};
