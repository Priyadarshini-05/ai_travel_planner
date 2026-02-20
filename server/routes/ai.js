const express = require("express");
const axios = require("axios");
const router = express.Router();

router.post("/generate", async (req, res) => {
    try {
        const { destination, days } = req.body;

        const response = await axios.post(
            "https://openrouter.ai/api/v1/chat/completions",
            {
                model: "meta-llama/llama-3.1-8b-instruct",
                messages: [
                    { role: "system", content: "You are a travel planner." },
                    { role: "user", content: `Plan a ${days}-day trip to ${destination}` }
                ]
            },
            {
                headers: {
                    "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
                    "Content-Type": "application/json"
                }
            }
        );

        res.json({
            itinerary: response.data.choices[0].message.content
        });

    } catch (error) {
        console.error("AI Error:", error.response?.data || error.message);
        res.status(500).json({ error: "Failed to generate itinerary" });
    }
});

module.exports = router;