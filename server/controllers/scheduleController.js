const Schedule = require('../models/schedule');

// Get schedule for students (usually based on a fixed set for now or filtered by role)
exports.getSchedules = async (req, res) => {
    try {
        // For simplicity, we fetch all schedules. In a real app, this would be filtered by class/section.
        const schedules = await Schedule.find().sort({ time: 1 });
        res.json(schedules);
    } catch (err) {
        res.status(500).json({ message: "Server error while fetching schedule" });
    }
};

// Admin can add a schedule
exports.addSchedule = async (req, res) => {
    try {
        const { day, subject, instructor, time, location } = req.body;
        const newSchedule = new Schedule({
            day,
            subject,
            instructor,
            time,
            location
        });
        await newSchedule.save();
        res.status(201).json(newSchedule);
    } catch (err) {
        res.status(500).json({ message: "Server error while adding schedule" });
    }
};

// Clear and Seed Schedule (Utility for demo)
exports.seedSchedules = async (req, res) => {
    try {
        await Schedule.deleteMany({});
        const demoSchedules = [
            { day: 'Monday', subject: 'Data Structures & Algorithms', instructor: 'Prof. Alan Turing', time: '09:00 AM', location: 'Room 101' },
            { day: 'Monday', subject: 'Computer Networks', instructor: 'Dr. Sarah Jenkins', time: '10:30 AM', location: 'Room 205' },
            { day: 'Monday', subject: 'Digital Electronics', instructor: 'Prof. Michael Faraday', time: '12:00 PM', location: 'Lab 3' },
            { day: 'Monday', subject: 'Operating Systems', instructor: 'Dr. Emily Watson', time: '02:00 PM', location: 'Room 302' },
            { day: 'Monday', subject: 'Machine Learning', instructor: 'Prof. James Brown', time: '03:30 PM', location: 'Seminar Room' }
        ];
        await Schedule.insertMany(demoSchedules);
        res.json({ message: "Schedules seeded successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
