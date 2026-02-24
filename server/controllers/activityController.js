const Activity = require("../models/activity");

// Get all activities (Admin only)
exports.getAllActivities = async (req, res) => {
    try {
        const activities = await Activity.find()
            .populate("user", "name role")
            .sort({ createdAt: -1 })
            .limit(50);
        res.json(activities);
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
};

// Internal function to log activity (not an export for route)
exports.logActivity = async (userId, userRole, action, details, targetType) => {
    try {
        const activity = new Activity({
            user: userId,
            role: userRole,
            action,
            details,
            targetType
        });
        await activity.save();
    } catch (err) {
        console.error("Failed to log activity:", err);
    }
};
