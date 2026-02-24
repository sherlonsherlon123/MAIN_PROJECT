const Notice = require("../models/notice");
const activityController = require("./activityController");

// Create a new notice (Admin only)
const createNotice = async (req, res) => {
    try {
        const { title, content, targetAudience, priority, postedBy } = req.body;

        let fileUrl = '';
        if (req.file) {
            fileUrl = `http://localhost:5001/uploads/${req.file.filename}`;
        }

        const newNotice = new Notice({
            title,
            content,
            fileUrl,
            targetAudience, // 'all', 'student', 'teacher'
            priority,
            postedBy, // User ID
        });

        await newNotice.save();

        // Log activity
        await activityController.logActivity(
            req.user.id,
            req.user.role,
            "Posted Notice",
            `Posted notice: ${title} for ${targetAudience}`,
            "Notice"
        );

        res.status(201).json({ message: "Notice created successfully", notice: newNotice });
    } catch (err) {
        console.error("Error creating notice:", err);
        res.status(500).json({ error: "Failed to create notice" });
    }
};

// Get all notices (Filtered by audience)
const getNotices = async (req, res) => {
    try {
        const { role } = req.query; // 'student' or 'teacher' or 'admin'

        let filter = {};
        if (role && role !== "admin") {
            filter = { targetAudience: { $in: ["all", role] } };
        }

        const notices = await Notice.find(filter).sort({ createdAt: -1 }).populate("postedBy", "name email");
        res.status(200).json(notices);
    } catch (err) {
        console.error("Error fetching notices:", err);
        res.status(500).json({ error: "Failed to fetch notices" });
    }
};

// Delete notice
const deleteNotice = async (req, res) => {
    try {
        const { id } = req.params;
        const notice = await Notice.findByIdAndDelete(id);

        // Log activity
        if (notice) {
            await activityController.logActivity(
                req.user.id,
                req.user.role,
                "Deleted Notice",
                `Deleted notice: ${notice.title}`,
                "Notice"
            );
        }

        res.status(200).json({ message: "Notice deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: "Failed to delete notice" });
    }
};

module.exports = { createNotice, getNotices, deleteNotice };
