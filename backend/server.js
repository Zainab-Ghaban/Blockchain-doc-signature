// backend/server.js
const express = require("express");
const app = express();

app.get("/", (req, res) => res.send("مرحبًا زينب! المشروع جاهز."));

app.listen(3000, () => console.log("Server on http://localhost:3000"));