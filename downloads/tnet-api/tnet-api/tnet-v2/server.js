const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("TNet API Working 🔥");
});

app.post("/analyze", (req, res) => {
  const text = req.body.text || "";

  res.json({
    success: true,
    receivedText: text,
    length: text.length
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});;
