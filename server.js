const express = require("express");
const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.send("مرحبًا زينب! 🚀 مشروع البلوك تشين جاهز للعمل!");
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});