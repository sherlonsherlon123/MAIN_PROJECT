const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const { getAssignedStudents, addMarks, addAttendance, getProfile } = require("../controllers/teacherController");

// @route   GET api/teacher/profile
// @desc    Get teacher profile
// @access  Private (Teacher)
router.get("/profile", auth, getProfile);

// @route   GET api/teacher/students
// @desc    Get all assigned students
// @access  Private (Teacher)
router.get("/students", auth, getAssignedStudents);

// @route   POST api/teacher/marks
// @desc    Add marks
// @access  Private (Teacher)
router.post("/marks", auth, addMarks);

// @route   POST api/teacher/attendance
// @desc    Add attendance
// @access  Private (Teacher)
router.post("/attendance", auth, addAttendance);

module.exports = router;
