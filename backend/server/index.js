// server/index.js
import express from "express";
import sqlite3 from "sqlite3";
import { open } from "sqlite";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// Open SQLite DB
let db;
(async () => {
  db = await open({
    filename: "./security.db",
    driver: sqlite3.Database,
  });

  // Create tables
  await db.exec(`
    CREATE TABLE IF NOT EXISTS scans (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      result TEXT,
      time TEXT
    );
  `);

  await db.exec(`
    CREATE TABLE IF NOT EXISTS penalties (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      count INTEGER
    );
  `);
})();

// Save scan log
app.post("/api/scans", async (req, res) => {
  const { name, result, time } = req.body;
  await db.run("INSERT INTO scans (name, result, time) VALUES (?, ?, ?)", [
    name,
    result,
    time,
  ]);
  res.json({ success: true });
});

// Get scan history
app.get("/api/scans", async (req, res) => {
  const rows = await db.all("SELECT * FROM scans ORDER BY id DESC LIMIT 20");
  res.json(rows);
});

// Add or update penalty
app.post("/api/penalties", async (req, res) => {
  const { name } = req.body;
  const row = await db.get("SELECT * FROM penalties WHERE name = ?", [name]);

  if (row) {
    await db.run("UPDATE penalties SET count = count + 1 WHERE name = ?", [
      name,
    ]);
  } else {
    await db.run("INSERT INTO penalties (name, count) VALUES (?, ?)", [
      name,
      1,
    ]);
  }

  res.json({ success: true });
});

// Get penalties
app.get("/api/penalties", async (req, res) => {
  const rows = await db.all("SELECT * FROM penalties ORDER BY count DESC");
  res.json(rows);
});

const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
