import React, { useState } from "react";

const sample = [
  { roll: "DEMO24CSE001", name: "Aarav Kumar", year: "1st Year", attendance: 92, marks: 78 },
  { roll: "DEMO23CSE014", name: "Ananya Rao", year: "2nd Year", attendance: 94, marks: 86 },
  { roll: "DEMO22ECE008", name: "Sai Teja", year: "3rd Year", attendance: 89, marks: 73 },
  { roll: "DEMO21CSE022", name: "Priya Sri", year: "4th Year", attendance: 96, marks: 91 },
];
function Faculty() {
  const [students, setStudents] = useState(sample);
  const [year, setYear] = useState("All Years");
  const [notice, setNotice] = useState("");
  const [material, setMaterial] = useState("");
  const visible = students.filter(s => year === "All Years" || s.year === year);
  const updateMarks = (roll) => {
    setStudents(current => current.map(s => s.roll === roll ? { ...s, marks: Math.min(100, s.marks + 1) } : s));
    setNotice("Demo marks updated on this screen. This change is not saved to the college database.");
  };
  return <main className="main"><h2 className="section-heading">Faculty ERP Portal</h2><div className="portal-box">
    <div className="demo-banner">DEMO PREVIEW · No real faculty login or student records</div>
    <h3>👩‍🏫 Faculty dashboard</h3><p>Illustration of the faculty workspace for student progress, attendance and learning resources.</p>
    <label htmlFor="faculty-demo-year">Academic year </label><select id="faculty-demo-year" value={year} onChange={e => setYear(e.target.value)}>{["All Years","1st Year","2nd Year","3rd Year","4th Year"].map(y=><option key={y}>{y}</option>)}</select>
    <div className="demo-table-wrap"><table className="mild-table"><thead><tr><th>Student</th><th>Year</th><th>Attendance</th><th>Sample marks</th><th>Demo action</th></tr></thead><tbody>{visible.map(s=><tr key={s.roll}><td>{s.name}<br/><small>{s.roll}</small></td><td>{s.year}</td><td>{s.attendance}%</td><td>{s.marks}/100</td><td><button onClick={()=>updateMarks(s.roll)}>+1 mark</button></td></tr>)}</tbody></table></div>
    {notice && <p className="demo-help" role="status">{notice}</p>}
    <div className="portal-result"><strong>Study material publishing preview</strong><input value={material} onChange={e=>setMaterial(e.target.value)} placeholder="Enter sample material title"/><button onClick={()=>setNotice(material.trim() ? "Preview: “"+material+"” is ready to publish after official faculty authentication is connected." : "Enter a material title first.")}>Preview upload</button></div>
  </div></main>;
}
export default Faculty;
