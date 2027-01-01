import React, { useState } from "react";

const initial = [
  { id: "D-001", name: "Aarav Kumar", role: "Student", department: "CSE", year: "1st Year" },
  { id: "D-002", name: "Ananya Rao", role: "Student", department: "CSE", year: "2nd Year" },
  { id: "D-003", name: "Dr. Meera Demo", role: "Faculty", department: "ECE", year: "—" },
  { id: "D-004", name: "Demo Office Admin", role: "Management", department: "Administration", year: "—" },
];
function Management() {
  const [records, setRecords] = useState(initial);
  const [name, setName] = useState("");
  const [role, setRole] = useState("Student");
  const [department, setDepartment] = useState("CSE");
  const [year, setYear] = useState("1st Year");
  const [message, setMessage] = useState("");
  const addRecord = () => {
    if (!name.trim()) { setMessage("Enter a sample name to preview adding a record."); return; }
    setRecords(current => [...current, { id: "D-"+String(current.length+1).padStart(3,"0"), name: name.trim(), role, department, year: role === "Student" ? year : "—" }]);
    setName(""); setMessage("Demo record added on this screen only. Nothing has been sent to the college database.");
  };
  return <main className="main"><h2 className="section-heading">Management ERP Portal</h2><div className="portal-box">
    <div className="demo-banner">DEMO PREVIEW · Sample data only · Official access requires college authorisation</div>
    <h3>🏛️ Management dashboard</h3>
    <div className="demo-stat-grid"><div><strong>{records.filter(r=>r.role==="Student").length}</strong><span>Demo students</span></div><div><strong>{records.filter(r=>r.role==="Faculty").length}</strong><span>Demo faculty</span></div><div><strong>{records.filter(r=>r.role==="Management").length}</strong><span>Demo management</span></div></div>
    <h3>Record management preview</h3><p>Add a sample student, faculty or management record to demonstrate how authorised updates could appear.</p>
    <input value={name} onChange={e=>setName(e.target.value)} placeholder="Sample name"/>
    <select value={role} onChange={e=>setRole(e.target.value)}><option>Student</option><option>Faculty</option><option>Management</option></select>
    <input value={department} onChange={e=>setDepartment(e.target.value)} placeholder="Department"/>
    {role==="Student" && <select value={year} onChange={e=>setYear(e.target.value)}>{["1st Year","2nd Year","3rd Year","4th Year"].map(y=><option key={y}>{y}</option>)}</select>}
    <button onClick={addRecord}>Add demo record</button>
    {message && <p className="demo-help" role="status">{message}</p>}
    <div className="demo-table-wrap"><table className="mild-table"><thead><tr><th>Demo ID</th><th>Name</th><th>Role</th><th>Department</th><th>Year</th></tr></thead><tbody>{records.map(r=><tr key={r.id}><td>{r.id}</td><td>{r.name}</td><td>{r.role}</td><td>{r.department}</td><td>{r.year}</td></tr>)}</tbody></table></div>
    <div className="portal-result"><strong>Proposed official workflow</strong><p>Management-authorised staff maintain the central records. Faculty updates assigned academic information. Students sign in to view only their own details. Approved changes then appear across the relevant portals.</p></div>
  </div></main>;
}
export default Management;
