app.post("/scan-image", async (req, res) => {
    try {
        const { image } = req.body;

        if (!image) {
            return res.status(400).json({
                error: "No image provided"
            });
        }

        const axios = require("axios");

        // 🔥 SIGHTENGINE API CALL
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

        const aiScore =
            data?.type?.ai_generated || 0;

        return res.json({
            ai_probability: Math.round(aiScore * 100),
            raw: data
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            error: "Sightengine failed"
        });
    }
});
