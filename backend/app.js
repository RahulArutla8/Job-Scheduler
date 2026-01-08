const express = require("express");
const cors = require("cors");
const axios = require("axios");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// 🔔 Replace this with YOUR webhook.site URL
const WEBHOOK_URL = "https://webhook.site/9e881c3f-99d6-4d4c-996f-22ce89d54d1a";


// ✅ CREATE JOB
app.post("/jobs", (req, res) => {
  const { taskName, payload, priority } = req.body;

  db.run(
    `INSERT INTO jobs(taskName, payload, priority, status)
     VALUES(?, ?, ?, 'pending')`,
    [taskName, JSON.stringify(payload), priority],
    function (err) {
      if (err) return res.status(500).json(err);

      res.json({ id: this.lastID, message: "Job Created" });
    }
  );
});


// ✅ GET JOBS (WITH FILTERS)
app.get("/jobs", (req, res) => {
  let query = "SELECT * FROM jobs WHERE 1=1";
  const params = [];

  if (req.query.status) {
    query += " AND status=?";
    params.push(req.query.status);
  }

  if (req.query.priority) {
    query += " AND priority=?";
    params.push(req.query.priority);
  }

  db.all(query, params, (err, rows) => {
    res.json(rows);
  });
});


// ✅ GET SINGLE JOB
app.get("/jobs/:id", (req, res) => {
  db.get("SELECT * FROM jobs WHERE id=?", [req.params.id], (err, row) => {
    if (!row) return res.status(404).json({ message: "Not found" });
    res.json(row);
  });
});


// ✅ RUN JOB
app.post("/run-job/:id", (req, res) => {
  const id = req.params.id;

  // set to running
  db.run(`UPDATE jobs SET status='running' WHERE id=?`, [id]);

  // simulate processing
  setTimeout(() => {
    db.run(
      `UPDATE jobs 
       SET status='completed', completedAt=CURRENT_TIMESTAMP 
       WHERE id=?`,
      [id]
    );

    // fetch job & send webhook
    db.get(`SELECT * FROM jobs WHERE id=?`, [id], async (err, job) => {
      if (job) {
        console.log("Sending webhook...");
        console.log(job);

        await axios.post(WEBHOOK_URL, job).catch(console.log);
      }
    });
  }, 3000);

  res.json({ message: "Job running" });
});


// ✅ DELETE JOB
app.delete("/jobs/:id", (req, res) => {
  const id = req.params.id;

  db.run(`DELETE FROM jobs WHERE id = ?`, [id], function (err) {
    if (err) return res.status(500).json({ error: err.message });

    if (this.changes === 0) {
      return res.status(404).json({ message: "Job not found" });
    }

    res.json({ message: "Job deleted successfully" });
  });
});


// 🚀 START SERVER
app.listen(5000, () => console.log("Backend running on port 5000"));
