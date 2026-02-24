const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const { getProfile, getMarks, getAttendance } = require("../controllers/studentController");

// @route   GET api/student/profile
// @desc    Get current student profile
// @access  Private (Student)
router.get("/profile", auth, getProfile);

// @route   GET api/student/marks
// @desc    Get current student marks
// @access  Private (Student)
router.get("/marks", auth, getMarks);

// @route   GET api/student/attendance
// @desc    Get current student attendance
// @access  Private (Student)
router.get("/attendance", auth, getAttendance);

module.exports = router;
