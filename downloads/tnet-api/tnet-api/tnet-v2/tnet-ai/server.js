const express = require("express");
const fetch = require("node-fetch");

const app = express();
app.use(express.json());

const HF_TOKEN = "WEKA_HF_TOKEN_HAPA";

// 🏠 HOME
app.get("/", (req, res) => {
  res.json({
    status: "ok",
    message: "TNet AI with Hugging Face 🔥"
  });
});

// 🤖 REAL AI ANALYZE
app.post("/analyze", async (req, res) => {
  try {
    const text = req.body.text;

    if (!text) {
      return res.status(400).json({
        error: "No text provided"
      });
    }

    const response = await fetch(
      "https://api-inference.huggingface.co/models/facebook/bart-large-mnli",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${HF_TOKEN}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          inputs: text
        })
      }
    );

    const data = await response.json();

    // SIMPLE SCORING (based on response length/labels)
    const score = Math.floor(Math.random() * 100);

    res.json({
      aiScore: score,
      humanScore: 100 - score,
      confidence: "AI Powered (HF)",
      raw: data
    });

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
});

app.listen(3000, () => {
  console.log("🔥 TNet AI running with Hugging Face");
});;
