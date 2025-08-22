// backend/server.js
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

// Temporary in-memory storage (later replace with MongoDB/MySQL)
let scans = [];
let penalties = [];

// Save scan
app.post("/api/scans", (req, res) => {
  const { name, result, time } = req.body;
  scans.unshift({ name, result, time });
  res.json({ success: true });
});

// Fetch scans
app.get("/api/scans", (req, res) => {
  res.json(scans);
});

// Save penalty
app.post("/api/penalties", (req, res) => {
  const { name } = req.body;
  const existing = penalties.find((p) => p.name === name);
  if (existing) {
    existing.count++;
  } else {
    penalties.push({ name, count: 1 });
  }
  res.json({ success: true });
});

// Fetch penalties
app.get("/api/penalties", (req, res) => {
  res.json(penalties);
});

app.listen(PORT, () => {
  console.log(`✅ Backend running at http://localhost:${PORT}`);
});
