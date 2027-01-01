import React, { useMemo, useState } from "react";

const demoStudents = [
  { roll_no: "DEMO24CSE001", name: "Aarav Kumar", branch: "CSE", current_year: "1st Year", current_sem: "1-2", section: "A", cgpa: "8.4", attendance: "92%", status: "Active" },
  { roll_no: "DEMO23CSE014", name: "Ananya Rao", branch: "CSE", current_year: "2nd Year", current_sem: "3-2", section: "A", cgpa: "8.7", attendance: "94%", status: "Active" },
  { roll_no: "DEMO22ECE008", name: "Sai Teja", branch: "ECE", current_year: "3rd Year", current_sem: "5-2", section: "B", cgpa: "8.1", attendance: "89%", status: "Active" },
  { roll_no: "DEMO21CSE022", name: "Priya Sri", branch: "CSE", current_year: "4th Year", current_sem: "7-2", section: "A", cgpa: "8.9", attendance: "96%", status: "Active" },
];

function Student() {
  const [year, setYear] = useState("All Years");
  const [roll, setRoll] = useState("");
  const [selected, setSelected] = useState(null);
  const students = useMemo(() => demoStudents.filter(s => year === "All Years" || s.current_year === year), [year]);
  const login = () => {
    const found = demoStudents.find(s => s.roll_no.toLowerCase() === roll.trim().toLowerCase());
    setSelected(found || null);
  };

  return <main className="main">
    <h2 className="section-heading">Student ERP Portal</h2>
    <div className="portal-box">
      <div className="demo-banner">DEMO PREVIEW · Sample records only · Not connected to official college data</div>
      <h3>🎓 Student login preview</h3>
      <p>Explore how students from all four years can access their own academic dashboard.</p>
      <input value={roll} onChange={e => setRoll(e.target.value)} placeholder="Demo roll number (e.g. DEMO24CSE001)" />
      <button onClick={login}>Open student dashboard</button>
      {selected && <div className="portal-result">
        <h3>{selected.name} · {selected.roll_no}</h3>
        <p>{selected.branch} · {selected.current_year} · Semester {selected.current_sem} · Section {selected.section}</p>
        <div className="demo-stat-grid"><div><strong>{selected.cgpa}</strong><span>CGPA</span></div><div><strong>{selected.attendance}</strong><span>Attendance</span></div><div><strong>{selected.status}</strong><span>Status</span></div></div>
        <h4>Academic overview</h4><p>Marks, attendance, timetable, study materials and fee information can appear here after authorised college data is connected.</p>
        <button onClick={() => setSelected(null)}>Close dashboard</button>
      </div>}
      {roll && !selected && <p className="demo-help">Use one of the sample roll numbers listed below.</p>}
    </div>
    <div className="portal-box">
      <h3>Students by academic year</h3>
      <label htmlFor="demo-year-filter">Filter year </label>
      <select id="demo-year-filter" value={year} onChange={e => setYear(e.target.value)}>
        {["All Years","1st Year","2nd Year","3rd Year","4th Year"].map(y => <option key={y}>{y}</option>)}
      </select>
      <div className="demo-table-wrap"><table className="mild-table"><thead><tr><th>Demo Roll No.</th><th>Student</th><th>Branch</th><th>Year</th><th>Semester</th></tr></thead><tbody>
        {students.map(s => <tr key={s.roll_no}><td>{s.roll_no}</td><td>{s.name}</td><td>{s.branch}</td><td>{s.current_year}</td><td>{s.current_sem}</td></tr>)}
      </tbody></table></div>
      <p className="demo-help">Try: DEMO24CSE001, DEMO23CSE014, DEMO22ECE008 or DEMO21CSE022.</p>
    </div>
  </main>;
}
export default Student;
