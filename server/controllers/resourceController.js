const Resource = require("../models/resource");
const activityController = require("./activityController");

// Add Resource (Teacher Only)
exports.addResource = async (req, res) => {
    try {
        const { title, description, subject, category, teacherId } = req.body;

        let url = req.body.url;
        if (req.file) {
            url = `http://localhost:5001/uploads/${req.file.filename}`;
        }

        const resource = new Resource({
            title,
            description,
            url,
            subject,
            category,
            teacher: teacherId,
        });
        await resource.save();

        // Log activity
        await activityController.logActivity(
            req.user.id,
            req.user.role,
            "Uploaded Resource",
            `Uploaded ${category}: ${title} for ${subject}`,
            "Resource"
        );

        res.status(201).json({ message: "Resource added successfully", resource });
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
};

// Get Resources (Student/Teacher)
exports.getResources = async (req, res) => {
    try {
        const { subject } = req.query;
        let filter = {};
        if (subject) filter.subject = subject;

        const resources = await Resource.find(filter).populate("teacher", "name");
        res.json(resources);
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
};

// Delete Resource
exports.deleteResource = async (req, res) => {
    try {
        const resource = await Resource.findByIdAndDelete(req.params.id);

        // Log activity
        if (resource) {
            await activityController.logActivity(
                req.user.id,
                req.user.role,
                "Deleted Resource",
                `Deleted ${resource.category}: ${resource.title}`,
                "Resource"
            );
        }

        res.json({ message: "Resource deleted" });
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
};
