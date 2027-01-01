const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export async function getUpdates() {
  const res = await fetch(`${API_BASE}/updates`);
  return res.json();
}

export async function studentLogin(roll, dob) {
  const res = await fetch(`${API_BASE}/student/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ roll, dob }),
  });
  if (!res.ok) throw new Error("Invalid Roll No or DOB");
  return res.json();
}

export async function getStudentByRoll(roll) {
  const res = await fetch(`${API_BASE}/student/${roll}`);
  if (!res.ok) throw new Error("Student not found");
  return res.json();
}

export async function getAllStudents() {
  const res = await fetch(`${API_BASE}/students`);
  return res.json();
}

export async function facultyLogin(facultyId, password) {
  const res = await fetch(`${API_BASE}/faculty/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ facultyId, password }),
  });
  if (!res.ok) throw new Error("Invalid Faculty ID or Password");
  return res.json();
}

export async function uploadMarks(data) {
  const res = await fetch(`${API_BASE}/faculty/marks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function uploadAttendance(data) {
  const res = await fetch(`${API_BASE}/faculty/attendance`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function uploadMaterial(data) {
  const res = await fetch(`${API_BASE}/faculty/material`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function getFeeReceipt(receiptNo, roll) {
  const res = await fetch(`${API_BASE}/fees/${receiptNo}/${roll}`);
  if (!res.ok) throw new Error("Receipt not found");
  return res.json();
}

export async function publishUpdate(text) {
  const res = await fetch(`${API_BASE}/updates`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });
  return res.json();
}