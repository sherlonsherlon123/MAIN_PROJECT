const express = require('express');
const router = express.Router();
const scheduleController = require('../controllers/scheduleController');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/all', authMiddleware, scheduleController.getSchedules);
router.post('/add', authMiddleware, scheduleController.addSchedule);
router.post('/seed', authMiddleware, scheduleController.seedSchedules);

module.exports = router;
