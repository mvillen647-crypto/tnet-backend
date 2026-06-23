const express = require("express");
const axios = require("axios");

const router = express.Router();

router.post("/", async (req, res) => {
  try {

    const text = req.body.text;

    const result = await axios.post(
      "https://api.winston.ai/v1/analysis",
      {
        text: text
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.WINSTON_API_KEY}`
        }
      }
    );

    res.json({
      text,
      ai: result.data
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
