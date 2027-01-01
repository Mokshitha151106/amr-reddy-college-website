import React, { useState, useEffect } from "react";
import { studentLogin, getStudentByRoll } from "../services/api";

function Student() {
  const [roll, setRoll] = useState("");
  const [dob, setDob] = useState("");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [quickRoll, setQuickRoll] = useState("");

  const handleLogin = async () => {
    if (!roll.trim() || !dob.trim()) return alert("Enter Roll No and DOB (DD-MM-YYYY)");
    setError("");
    try {
      const res = await studentLogin(roll, dob);
      setData(res);
    } catch (e) {
      setError(e.message);
    }
  };

  const handleQuickLookup = async () => {
    if (!quickRoll.trim()) return;
    setError("");
    try {
      const res = await getStudentByRoll(quickRoll);
      setData(res);
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <main className="main">
      <h2 className="section-heading">Student ERP Portal — All Years &amp; Programs</h2>

      {!data ? (
        <>
          <div className="portal-box">
            <h3 style={{ color: "#ffd700", marginTop: 0 }}>🎓 Student Login (Roll No + DOB)</h3>
            <input
              type="text"
              placeholder="Roll Number (e.g. 22A91A0501)"
              value={roll}
              onChange={(e) => setRoll(e.target.value)}
            />
            <input
              type="text"
              placeholder="DOB (DD-MM-YYYY e.g. 15-08-2004)"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
            />
            <br />
            <button onClick={handleLogin}>Login &amp; View Full Profile</button>
            {error && <p style={{ color: "#ff6b6b", marginTop: 10 }}>{error}</p>}
          </div>

          <div className="portal-box">
            <h3 style={{ color: "#ffd700", marginTop: 0 }}>🔎 Or Click Roll No to View Instantly</h3>
            <input
              type="text"
              placeholder="Enter Roll No to view all details"
              value={quickRoll}
              onChange={(e) => setQuickRoll(e.target.value)}
            />
            <br />
            <button onClick={handleQuickLookup}>View Student Details</button>
          </div>
        </>
      ) : (
        <div className="portal-box" style={{ textAlign: "left" }}>
          <h3 style={{ color: "#00ff88", textAlign: "center" }}>
            ✅ {data.student.name} ({data.student.roll_no})
          </h3>

          {/* PERSONAL & ACADEMIC DETAILS */}
          <div className="portal-result">
            <strong>🎓 Personal &amp; Academic Details:</strong><br />
            Program: {data.student.program} | Branch: {data.student.branch}<br />
            Year: {data.student.current_year} | Semester: {data.student.current_sem} | Section: {data.student.section}<br />
            Batch: {data.student.batch} | Regulation: {data.student.regulation} | Admission No: {data.student.admission_no}<br />
            DOB: {data.student.dob} | Gender: {data.student.gender} | Blood Group: {data.student.blood_group}<br />
            Parent/Guardian: {data.student.parent_name} | Phone: {data.student.phone}<br />
            Email: {data.student.email}<br />
            Address: {data.student.address}<br />
            CGPA: {data.student.cgpa} | Attendance: {data.student.attendance} | Backlogs: {data.student.backlogs}<br />
            Fee Status: {data.student.fee_status} | Hall Ticket: {data.student.hall_ticket}
          </div>

          {/* MARKS ALL SEMESTERS */}
          <div className="portal-result">
            <strong>📚 Semester Marks (All Semesters):</strong><br />
            {data.marks.length === 0 ? "No marks uploaded yet." :
              data.marks.map((m, i) => (
                <div key={i}>
                  [{m.semester}] {m.subject_code} — {m.subject_name}: Int {m.internal_marks} + Ext {m.external_marks} = <strong>{m.total_marks}</strong> ({m.grade}) [{m.status}]
                </div>
              ))
            }
          </div>

          {/* ATTENDANCE */}
          <div className="portal-result">
            <strong>📊 Attendance:</strong><br />
            {data.attendance.length === 0 ? "No attendance records." :
              data.attendance.map((a, i) => (
                <div key={i}>{a.semester} — {a.subject_name}: {a.attended}/{a.total_classes} ({a.percentage})</div>
              ))
            }
          </div>

          {/* FEES */}
          <div className="portal-result">
            <strong>💰 Fee Receipts:</strong><br />
            {data.fees.length === 0 ? "No fee receipts." :
              data.fees.map((f, i) => (
                <div key={i}>Receipt {f.receipt_no} — {f.fee_type}: {f.amount} ({f.paid_date}) {f.status}</div>
              ))
            }
          </div>

          {/* TIMETABLE */}
          <div className="portal-result">
            <strong>🗓 Timetable ({data.student.branch} — {data.student.current_sem}):</strong><br />
            {data.timetable.length === 0 ? "No timetable uploaded." :
              data.timetable.map((t, i) => (
                <div key={i}>{t.day_name}: {t.period_1} | {t.period_2} | {t.period_3} | {t.period_4}</div>
              ))
            }
          </div>

          {/* STUDY MATERIALS */}
          <div className="portal-result">
            <strong>📖 Study Materials:</strong><br />
            {data.materials.length === 0 ? "No materials uploaded yet." :
              data.materials.map((m, i) => (
                <div key={i}>{m.subject_name} — {m.title} ({m.link_or_path}) by {m.uploaded_by}</div>
              ))
            }
          </div>

          <button onClick={() => setData(null)} style={{ marginTop: 15 }}>Logout / Search Another</button>
        </div>
      )}
    </main>
  );
}

export default Student;