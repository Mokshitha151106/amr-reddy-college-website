import express from "express";
import cors from "cors";
import { pool } from "./db.js";

const app = express();
app.use(cors());
app.use(express.json());

// 1. GET real-time updates
app.get("/api/updates", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT id, text, created_at FROM updates ORDER BY id DESC LIMIT 10");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. POST publish update
app.post("/api/updates", async (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: "Text required" });
  try {
    const [r] = await pool.query("INSERT INTO updates (text) VALUES (?)", [text]);
    res.json({ id: r.insertId, text });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. POST Student Login (Roll No + DOB) — returns EVERYTHING at once
app.post("/api/student/login", async (req, res) => {
  const { roll, dob } = req.body;
  try {
    const [stu] = await pool.query(
      "SELECT * FROM students WHERE roll_no = ? AND dob = ?",
      [roll.toUpperCase(), dob]
    );
    if (stu.length === 0) return res.status(401).json({ error: "Invalid Roll No or DOB" });

    const student = stu[0];
    const [marks] = await pool.query("SELECT * FROM student_marks WHERE roll_no = ? ORDER BY semester, id", [student.roll_no]);
    const [attendance] = await pool.query("SELECT * FROM student_attendance WHERE roll_no = ?", [student.roll_no]);
    const [fees] = await pool.query("SELECT * FROM student_fees WHERE roll_no = ?", [student.roll_no]);
    const [timetable] = await pool.query("SELECT * FROM student_timetable WHERE branch = ? AND semester = ?", [student.branch, student.current_sem]);
    const [materials] = await pool.query("SELECT * FROM study_materials WHERE branch = ? AND semester = ? ORDER BY id DESC", [student.branch, student.current_sem]);

    res.json({ student, marks, attendance, fees, timetable, materials });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4. GET quick student lookup by Roll No (for clicking Roll No)
app.get("/api/student/:roll", async (req, res) => {
  const roll = req.params.roll.toUpperCase();
  try {
    const [stu] = await pool.query("SELECT * FROM students WHERE roll_no = ?", [roll]);
    if (stu.length === 0) return res.status(404).json({ error: "Student not found" });
    const student = stu[0];
    const [marks] = await pool.query("SELECT * FROM student_marks WHERE roll_no = ? ORDER BY semester, id", [roll]);
    const [attendance] = await pool.query("SELECT * FROM student_attendance WHERE roll_no = ?", [roll]);
    const [fees] = await pool.query("SELECT * FROM student_fees WHERE roll_no = ?", [roll]);
    const [timetable] = await pool.query("SELECT * FROM student_timetable WHERE branch = ? AND semester = ?", [student.branch, student.current_sem]);
    const [materials] = await pool.query("SELECT * FROM study_materials WHERE branch = ? AND semester = ? ORDER BY id DESC", [student.branch, student.current_sem]);
    res.json({ student, marks, attendance, fees, timetable, materials });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 5. GET all students list (for Faculty/Management)
app.get("/api/students", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT roll_no, name, program, branch, current_year, current_sem FROM students ORDER BY roll_no");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 6. Faculty login
app.post("/api/faculty/login", async (req, res) => {
  const { facultyId, password } = req.body;
  try {
    const [rows] = await pool.query(
      "SELECT * FROM faculty WHERE faculty_id = ? AND password = ?",
      [facultyId, password]
    );
    if (rows.length === 0) return res.status(401).json({ error: "Invalid Faculty ID or Password" });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 7. Faculty upload marks
app.post("/api/faculty/marks", async (req, res) => {
  const { roll_no, semester, subject_code, subject_name, internal_marks, external_marks, total_marks, grade, credits, status } = req.body;
  try {
    await pool.query(
      `INSERT INTO student_marks (roll_no, semester, subject_code, subject_name, internal_marks, external_marks, total_marks, grade, credits, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [roll_no, semester, subject_code, subject_name, internal_marks, external_marks, total_marks, grade, credits, status || "PASS"]
    );
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 8. Faculty mark attendance
app.post("/api/faculty/attendance", async (req, res) => {
  const { roll_no, semester, subject_name, attended, total_classes } = req.body;
  const percentage = total_classes > 0 ? ((attended / total_classes) * 100).toFixed(1) + "%" : "0%";
  try {
    await pool.query(
      `INSERT INTO student_attendance (roll_no, semester, subject_name, attended, total_classes, percentage)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [roll_no, semester, subject_name, attended, total_classes, percentage]
    );
    res.json({ success: true, percentage });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 9. Faculty upload study material
app.post("/api/faculty/material", async (req, res) => {
  const { branch, semester, subject_name, title, link_or_path, uploaded_by } = req.body;
  try {
    await pool.query(
      `INSERT INTO study_materials (branch, semester, subject_name, title, link_or_path, uploaded_by)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [branch, semester, subject_name, title, link_or_path, uploaded_by]
    );
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 10. Fee receipt verify
app.get("/api/fees/:receiptNo/:roll", async (req, res) => {
  const { receiptNo, roll } = req.params;
  try {
    const [rows] = await pool.query("SELECT * FROM student_fees WHERE receipt_no = ? AND roll_no = ?", [receiptNo, roll.toUpperCase()]);
    if (rows.length === 0) return res.status(404).json({ error: "Receipt not found" });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Backend running on http://localhost:${PORT}`));