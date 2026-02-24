const express = require("express");
const router = express.Router();
const assignmentController = require("../controllers/assignmentController");
const authMiddleware = require("../middleware/authMiddleware");
const multer = require("multer");
const path = require("path");

// Multer Config
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

// All routes require authentication
router.use(authMiddleware);

// Teacher routes
router.post("/", upload.single("file"), assignmentController.createAssignment);
router.get("/teacher", assignmentController.getTeacherAssignments);
router.get("/details/:id", assignmentController.getAssignmentDetails);
router.put("/grade/:submissionId", assignmentController.gradeSubmission);

// Student routes
router.get("/student", assignmentController.getStudentAssignments);
router.post("/submit/:id", upload.single("file"), assignmentController.submitAssignment);

module.exports = router;
