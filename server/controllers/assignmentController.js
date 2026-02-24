const Assignment = require("../models/assignment");
const Submission = require("../models/submission");
const User = require("../models/user");
const activityController = require("./activityController");

// Create Assignment (Teacher only)
exports.createAssignment = async (req, res) => {
    try {
        const { title, deadline, subject } = req.body;

        if (!req.file) {
            return res.status(400).json({ message: "Please upload a file" });
        }

        const assignment = new Assignment({
            title,
            fileUrl: req.file.path,
            deadline,
            subject,
            teacher: req.user.id
        });
        await assignment.save();

        await activityController.logActivity(
            req.user.id,
            "teacher",
            "Created Assignment",
            `Created assignment: ${title}`,
            "Assignment"
        );

        res.status(201).json(assignment);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

// Get all assignments for Teacher
exports.getTeacherAssignments = async (req, res) => {
    try {
        const assignments = await Assignment.find({ teacher: req.user.id }).sort({ createdAt: -1 });
        res.json(assignments);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

// Get assignment details with submissions (Teacher only)
exports.getAssignmentDetails = async (req, res) => {
    try {
        const assignment = await Assignment.findById(req.params.id);
        if (!assignment) return res.status(404).json({ message: "Assignment not found" });

        const submissions = await Submission.find({ assignment: req.params.id }).populate("student", "name registerNumber");

        // Find students who haven't submitted
        const allStudents = await User.find({ role: "student", status: "approved" }).select("name registerNumber");
        const submittedStudentIds = submissions.map(s => s.student._id.toString());
        const pendingStudents = allStudents.filter(s => !submittedStudentIds.includes(s._id.toString()));

        res.json({ assignment, submissions, pendingStudents });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

// Grade a submission (Teacher only)
exports.gradeSubmission = async (req, res) => {
    try {
        const { grade, feedback } = req.body;
        const submission = await Submission.findByIdAndUpdate(
            req.params.submissionId,
            { grade, feedback, status: "graded" },
            { new: true }
        ).populate("student", "name");

        if (!submission) return res.status(404).json({ message: "Submission not found" });

        await activityController.logActivity(
            req.user.id,
            "teacher",
            "Graded Assignment",
            `Graded submission for ${submission.student.name}`,
            "Assignment"
        );

        res.json(submission);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

// Get all assignments for Student (with their submission status)
exports.getStudentAssignments = async (req, res) => {
    try {
        const assignments = await Assignment.find().populate("teacher", "name").sort({ deadline: 1 });
        const submissions = await Submission.find({ student: req.user.id });

        const assignmentsWithStatus = assignments.map(assignment => {
            const submission = submissions.find(s => s.assignment.toString() === assignment._id.toString());
            return {
                ...assignment.toObject(),
                submissionStatus: submission ? (submission.status === "graded" ? "Graded" : "Submitted") : "Pending",
                grade: submission ? submission.grade : null,
                feedback: submission ? submission.feedback : null,
                submissionDate: submission ? submission.submittedAt : null
            };
        });

        res.json(assignmentsWithStatus);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

// Submit Assignment (Student only)
exports.submitAssignment = async (req, res) => {
    try {
        const assignmentId = req.params.id;

        if (!req.file) {
            return res.status(400).json({ message: "Please upload a file" });
        }

        // Check if already submitted
        const existingSubmission = await Submission.findOne({ assignment: assignmentId, student: req.user.id });
        if (existingSubmission) {
            return res.status(400).json({ message: "Assignment already submitted" });
        }

        const submission = new Submission({
            assignment: assignmentId,
            student: req.user.id,
            fileUrl: req.file.path
        });
        await submission.save();

        await activityController.logActivity(
            req.user.id,
            "student",
            "Submitted Assignment",
            `Submitted assignment ID: ${assignmentId}`,
            "Assignment"
        );

        res.status(201).json(submission);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};
