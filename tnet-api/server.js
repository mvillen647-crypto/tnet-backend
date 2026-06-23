const express = require("express");
const cors = require("cors");
const detectAI = require("./detector");

const app = express();

app.use(cors());
app.use(express.json());

const API_KEY = "TNET123456";

function auth(req, res, next) {
  const key = req.headers["x-api-key"];

  if (!key || key !== API_KEY) {
    return res.status(401).json({ error: "Invalid API Key" });
  }

  next();
}

app.post("/api/detect", auth, (req, res) => {
  const { text } = req.body;

  if (!text) {
    return res.status(400).json({ error: "Text required" });
  }

  const result = detectAI(text);

  res.json({
    input: text,
    ...result
  });
});

app.listen(3000, "0.0.0.0", () => {
  console.log("TNet API running on port 3000");
  console.log("API KEY:", API_KEY);
});;
