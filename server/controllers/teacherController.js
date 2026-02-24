const User = require("../models/user");
const Marks = require("../models/marks");
const Attendance = require("../models/attendance");
const activityController = require("./activityController");

// Get all approved students
exports.getAssignedStudents = async (req, res) => {
    try {
        // In a future version, we could filter by class/subject if that existed.
        // For now, return all approved students.
        const students = await User.find({ role: "student", status: "approved" }).select("-password");
        res.json(students);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

// Add/Update Marks
exports.addMarks = async (req, res) => {
    const { studentId, subject, score, maxScore, examDate, semester } = req.body;

    try {
        // Check if student exists
        const student = await User.findById(studentId);
        if (!student || student.role !== "student") {
            return res.status(404).json({ message: "Student not found" });
        }

        // Update if marks for same student, subject and semester already exist, else create new
        const marks = await Marks.findOneAndUpdate(
            { student: studentId, subject, semester },
            {
                student: studentId,
                subject,
                score,
                maxScore,
                teacher: req.user.id,
                examDate: examDate || new Date(),
                semester
            },
            { new: true, upsert: true }
        );

        // Log activity
        await activityController.logActivity(
            req.user.id,
            "teacher",
            "Updated Marks",
            `Updated marks for ${student.name} in ${subject}`,
            "Student"
        );

        res.status(201).json({ message: "Marks updated successfully", marks });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

// Add Attendance
exports.addAttendance = async (req, res) => {
    const { studentId, date, status } = req.body;

    try {
        // Check if student exists
        const student = await User.findById(studentId);
        if (!student || student.role !== "student") {
            return res.status(404).json({ message: "Student not found" });
        }

        // Upsert acts as "Add or Update"
        const attendance = await Attendance.findOneAndUpdate(
            { student: studentId, date: new Date(date) },
            {
                student: studentId,
                date: new Date(date),
                status,
                teacher: req.user.id
            },
            { new: true, upsert: true }
        );

        // Log activity
        await activityController.logActivity(
            req.user.id,
            "teacher",
            "Recorded Attendance",
            `Recorded ${status} for ${student.name} on ${new Date(date).toLocaleDateString()}`,
            "Student"
        );

        res.status(201).json({ message: "Attendance recorded successfully", attendance });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};
// Get Teacher Profile
exports.getProfile = async (req, res) => {
    try {
        const teacher = await User.findById(req.user.id).select("-password");
        if (!teacher) return res.status(404).json({ message: "Teacher not found" });
        res.json(teacher);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};
