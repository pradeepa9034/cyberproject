const express = require('express');
const router = express.Router();
const Report = require('../models/Report');

router.get('/score', async (req, res) => {
    try {
        const { lat, lng } = req.query;
        if (!lat || !lng) return res.status(400).json({ message: 'Coordinates required' });

        const radius = 2000; // 2km radius
        const reports = await Report.find({
            location: {
                $near: {
                    $geometry: { type: "Point", coordinates: [parseFloat(lng), parseFloat(lat)] },
                    $maxDistance: radius
                }
            }
        });

        // Risk Score Calculation Factors:
        // Number of crime reports in the area
        // Time of day
        // Severity of reports

        const crimeReportsCount = reports.filter(r => ['Theft', 'Harassment'].includes(r.category)).length;
        const totalReports = reports.length;

        const currentHour = new Date().getHours();
        const nightFactor = (currentHour >= 22 || currentHour <= 5) ? 20 : 0;

        // Base risk calculation
        // Lower is more dangerous (0-100)
        let riskValue = 100 - (crimeReportsCount * 15) - (totalReports * 5) - nightFactor;

        if (riskValue < 0) riskValue = 0;
        if (riskValue > 100) riskValue = 100;

        let status = 'Safe';
        if (riskValue < 50) status = 'Dangerous';
        else if (riskValue < 80) status = 'Moderate Risk';

        res.json({ riskScore: riskValue, status, reportCount: totalReports, lat, lng });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
