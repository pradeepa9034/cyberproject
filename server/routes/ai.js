const express = require('express');
const router = express.Router();
const { OpenAI } = require('openai');
const Report = require('../models/Report');

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

router.post('/chat', async (req, res) => {
    try {
        const { message, location } = req.body;

        // Fetch context for the location
        let reportsContext = "";
        if (location) {
            const reports = await Report.find({
                location: {
                    $near: {
                        $geometry: { type: "Point", coordinates: [location.lng, location.lat] },
                        $maxDistance: 5000 // 5km radius
                    }
                }
            }).limit(5);
            reportsContext = reports.map(r => `${r.category}: ${r.description}`).join("\n");
        }

        const systemPrompt = `You are SafeTour AI, a tourist safety assistant. 
        Analyze the following safety reports for the area and provide advice:
        ${reportsContext || "No recent reports nearby."}
        Keep responses concise and helpful.`;

        const response = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: message }
            ],
        });

        res.json({ reply: response.choices[0].message.content });
    } catch (err) {
        if (err.status === 401) {
            return res.json({ reply: "I'm sorry, I cannot connect to my brain right now (API Key missing). However, based on local data, please stay in well-lit areas." });
        }
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
