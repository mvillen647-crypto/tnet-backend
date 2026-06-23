const express = require("express");
const cloudinary = require("../services/cloudinary");
const axios = require("axios");

const router = express.Router();

router.post("/", async (req, res) => {
  try {

    const imageUrl = req.body.image;

    // 1. Upload to Cloudinary
    const upload = await cloudinary.uploader.upload(imageUrl);

    // 2. Send to Sightengine
    const result = await axios.get("https://api.sightengine.com/1.0/check.json", {
      params: {
        url: upload.secure_url,
        models: "nudity,weapon,alcohol,violence",
        api_user: process.env.SIGHTENGINE_API_USER,
        api_secret: process.env.SIGHTENGINE_API_SECRET
      }
    });

    // 3. Return result
    res.json({
      image: upload.secure_url,
      ai: result.data
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
