const express = require('express');
const router = express.Router();
const Report = require('../models/Report');
const auth = require('../middleware/auth');

// Get all reports
router.get('/', async (req, res) => {
    try {
        const reports = await Report.find().sort({ timestamp: -1 });
        res.json(reports);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Submit a new report
router.post('/', auth, async (req, res) => {
    try {
        const { location, category, description, severity } = req.body;
        const newReport = new Report({
            userId: req.user.id,
            location,
            category,
            description,
            severity
        });
        await newReport.save();

        // Emit to all connected clients (we will pass io later)
        req.app.get('socketio').emit('newReport', newReport);

        res.json(newReport);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
