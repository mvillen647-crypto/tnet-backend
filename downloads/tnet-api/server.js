const express = require("express");
const app = express();

app.use(express.json());

// HOME ROUTE
app.get("/", (req, res) => {
  res.json({ message: "TNet API is running 🔥" });
});

// ANALYZE ROUTE
app.post("/analyze", (req, res) => {
  const text = req.body.text || "";

  let aiScore = Math.floor(Math.random() * 100);
  let humanScore = 100 - aiScore;

  res.json({
    aiScore,
    humanScore,
    input: text,
    message: "Analysis complete"
  });
});

app.listen(3000, () => {
  console.log("TNet API running on port 3000");
});
