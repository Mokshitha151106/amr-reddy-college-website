import React, { useState, useEffect } from "react";
import { facultyLogin, getAllStudents, uploadMarks, uploadAttendance, uploadMaterial } from "../services/api";

function Faculty() {
  const [facultyId, setFacultyId] = useState("");
  const [password, setPassword] = useState("");
  const [faculty, setFaculty] = useState(null);
  const [error, setError] = useState("");
  const [students, setStudents] = useState([]);

  // Marks form
  const [mRoll, setMRoll] = useState("");
  const [mSem, setMSem] = useState("4-2");
  const [mCode, setMCode] = useState("");
  const [mName, setMName] = useState("");
  const [mInt, setMInt] = useState("");
  const [mExt, setMExt] = useState("");
  const [mGrade, setMGrade] = useState("A");

  // Attendance form
  const [aRoll, setARoll] = useState("");
  const [aSem, setASem] = useState("4-2");
  const [aSub, setASub] = useState("");
  const [aAtt, setAAtt] = useState("");
  const [aTot, setATot] = useState("");

  // Material form
  const [matBranch, setMatBranch] = useState("CSE");
  const [matSem, setMatSem] = useState("4-2");
  const [matSub, setMatSub] = useState("");
  const [matTitle, setMatTitle] = useState("");
  const [matLink, setMatLink] = useState("");

  useEffect(() => {
    if (faculty) {
      getAllStudents().then(setStudents).catch(() => {});
    }
  }, [faculty]);

  const handleLogin = async () => {
    if (!facultyId.trim() || !password.trim()) return alert("Enter Faculty ID and Password");
    setError("");
    try {
      const data = await facultyLogin(facultyId, password);
      setFaculty(data);
    } catch (e) {
      setError(e.message);
    }
  };

  const submitMarks = async () => {
    const intM = Number(mInt), extM = Number(mExt);
    const total = intM + extM;
    await uploadMarks({
      roll_no: mRoll, semester: mSem, subject_code: mCode, subject_name: mName,
      internal_marks: intM, external_marks: extM, total_marks: total, grade: mGrade, credits: 4, status: "PASS"
    });
    alert("Marks uploaded to MySQL ✅");
  };

  const submitAttendance = async () => {
    const res = await uploadAttendance({
      roll_no: aRoll, semester: aSem, subject_name: aSub,
      attended: Number(aAtt), total_classes: Number(aTot)
    });
    alert(`Attendance saved (${res.percentage}) ✅`);
  };

  const submitMaterial = async () => {
    await uploadMaterial({
      branch: matBranch, semester: matSem, subject_name: matSub,
      title: matTitle, link_or_path: matLink, uploaded_by: faculty.faculty_id
    });
    alert("Study material uploaded ✅");
  };

  return (
    <main className="main">
      <h2 className="section-heading">Faculty ERP Portal</h2>

      {!faculty ? (
        <div className="portal-box">
          <h3 style={{ color: "#ffd700" }}>👨‍🏫 Faculty Login</h3>
          <input placeholder="Faculty ID (FAC101)" value={facultyId} onChange={(e) => setFacultyId(e.target.value)} />
          <input type="password" placeholder="Password (1234)" value={password} onChange={(e) => setPassword(e.target.value)} />
          <br />
          <button onClick={handleLogin}>Login</button>
          {error && <p style={{ color: "#ff6b6b" }}>{error}</p>}
        </div>
      ) : (
        <>
          <div className="portal-box">
            <h3 style={{ color: "#00ff88", textAlign: "center" }}>
              ✅ {faculty.name} ({faculty.department})
            </h3>

            {/* STUDENT LIST */}
            <div className="portal-result">
              <strong>👥 Students (All Years &amp; Branches):</strong>
              <table className="mild-table" style={{ width: "100%" }}>
                <thead>
                  <tr><th>Roll No</th><th>Name</th><th>Program</th><th>Branch</th><th>Year</th><th>Sem</th></tr>
                </thead>
                <tbody>
                  {students.map((s, i) => (
                    <tr key={i}>
                      <td>{s.roll_no}</td><td>{s.name}</td><td>{s.program}</td><td>{s.branch}</td><td>{s.current_year}</td><td>{s.current_sem}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* UPLOAD MARKS */}
            <div className="portal-result">
              <strong>📝 Upload Marks:</strong><br />
              <input placeholder="Roll No" value={mRoll} onChange={(e) => setMRoll(e.target.value)} />
              <input placeholder="Semester (4-2)" value={mSem} onChange={(e) => setMSem(e.target.value)} />
              <input placeholder="Subject Code" value={mCode} onChange={(e) => setMCode(e.target.value)} />
              <input placeholder="Subject Name" value={mName} onChange={(e) => setMName(e.target.value)} />
              <input type="number" placeholder="Internal Marks" value={mInt} onChange={(e) => setMInt(e.target.value)} />
              <input type="number" placeholder="External Marks" value={mExt} onChange={(e) => setMExt(e.target.value)} />
              <input placeholder="Grade (A/B+/etc)" value={mGrade} onChange={(e) => setMGrade(e.target.value)} />
              <button onClick={submitMarks}>Upload Marks</button>
            </div>

            {/* MARK ATTENDANCE */}
            <div className="portal-result">
              <strong>📊 Mark Attendance:</strong><br />
              <input placeholder="Roll No" value={aRoll} onChange={(e) => setARoll(e.target.value)} />
              <input placeholder="Semester (4-2)" value={aSem} onChange={(e) => setASem(e.target.value)} />
              <input placeholder="Subject Name" value={aSub} onChange={(e) => setASub(e.target.value)} />
              <input type="number" placeholder="Attended Classes" value={aAtt} onChange={(e) => setAAtt(e.target.value)} />
              <input type="number" placeholder="Total Classes" value={aTot} onChange={(e) => setATot(e.target.value)} />
              <button onClick={submitAttendance}>Save Attendance</button>
            </div>

            {/* UPLOAD MATERIAL */}
            <div className="portal-result">
              <strong>📖 Upload Study Material / Deliver:</strong><br />
              <input placeholder="Branch (CSE)" value={matBranch} onChange={(e) => setMatBranch(e.target.value)} />
              <input placeholder="Semester (4-2)" value={matSem} onChange={(e) => setMatSem(e.target.value)} />
              <input placeholder="Subject Name" value={matSub} onChange={(e) => setMatSub(e.target.value)} />
              <input placeholder="Title / Topic" value={matTitle} onChange={(e) => setMatTitle(e.target.value)} />
              <input placeholder="Link or File Path" value={matLink} onChange={(e) => setMatLink(e.target.value)} />
              <button onClick={submitMaterial}>Upload Material</button>
            </div>

            <button onClick={() => setFaculty(null)} style={{ marginTop: 15 }}>Logout</button>
          </div>
        </>
      )}
    </main>
  );
}

export default Faculty;