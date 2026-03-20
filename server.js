const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());

const PORT = process.env.PORT || 3000;

app.get("/ask", async (req, res) => {
    const prompt = req.query.prompt;
    const userKey = req.headers["x-api-key"];

    if (!prompt || !userKey) {
        return res.status(400).send("Missing prompt or API key");
    }

    try {
        const response = await axios.post(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${userKey}`,
            {
                contents: [{ parts: [{ text: prompt }] }]
            }
        );

        const text = response.data.candidates?.[0]?.content?.parts?.[0]?.text;

        if (!text) {
            return res.status(502).send("No text returned by Gemini");
        }

        return res.send(text);
    } catch (err) {
        if (err.response) {
            return res.status(err.response.status).send("Gemini API error");
        }
        return res.status(500).send("Error: " + err.message);
    }
});

app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});
