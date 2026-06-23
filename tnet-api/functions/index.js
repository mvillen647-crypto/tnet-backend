const functions = require("firebase-functions");
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({ origin: true }));
app.use(express.json());

// TEST ROUTE
app.get("/", (req, res) => {
    res.json({
        message: "TNet API is running 🚀"
    });
});

// SIMPLE AI IMAGE DETECTION ROUTE (PLACEHOLDER FOR SIGHTENGINE)
app.post("/scan-image", async (req, res) => {
    try {
        const { image } = req.body;

        if (!image) {
            return res.status(400).json({
                error: "No image provided"
            });
        }

        // 👉 HAPA BAADAE TUTA CONNECT SIGHTENGINE
        const fakeResult = {
            ai_probability: 65,
            label: "AI Generated (Demo)"
        };

        return res.json(fakeResult);

    } catch (error) {
        return res.status(500).json({
            error: "Server error"
        });
    }
});

// EXPORT FUNCTION
exports.api = functions.https.onRequest(app);
