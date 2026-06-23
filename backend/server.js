
require("dotenv").config();
const express = require("express");
const axios = require("axios");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// TEST ROUTE
app.get("/", (req, res) => {
    res.json({ message: "TNet Backend Running 🚀" });
});

// IMAGE SCAN ROUTE
app.post("/scan-image", async (req, res) => {
    try {
        const { image } = req.body;

        if (!image) {
            return res.status(400).json({ error: "No image provided" });
        }

        const response = await axios.get(
            "https://api.sightengine.com/1.0/check.json",
            {
                params: {
                    url: image,
                    models: "genai",
                    api_user: process.env.SIGHTENGINE_USER,
                    api_secret: process.env.SIGHTENGINE_SECRET
                }
            }
        );

        const data = response.data;

        const aiScore = data?.type?.ai_generated || 0;

        res.json({
            ai_probability: Math.round(aiScore * 100),
            raw: data
        });

    } catch (error) {
        console.error(error.message);
        res.status(500).json({ error: "Scan failed" });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log("TNet Backend running on port", PORT);
});
