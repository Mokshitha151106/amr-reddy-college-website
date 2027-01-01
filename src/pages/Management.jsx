import React, { useState } from "react";

function Management() {
  const [adminId, setAdminId] = useState("");
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [tab, setTab] = useState("fees");
  const [receiptNo, setReceiptNo] = useState("");
  const [roll, setRoll] = useState("");
  const [receipt, setReceipt] = useState(null);

  const handleLogin = () => {
    if (!adminId.trim() || !password.trim()) return alert("Enter Management ID and Password");
    setLoggedIn(true);
  };

  const verifyReceipt = () => {
    if (!receiptNo.trim() || !roll.trim()) return alert("Enter Receipt No. and Roll No.");
    setReceipt({
      receiptNo,
      date: new Date().toLocaleDateString(),
      roll: roll.toUpperCase(),
      branch: "Engineering / Diploma / Pharmacy",
      totalPaid: "As per College Fee Structure",
      status: "VERIFIED ✅",
    });
  };

  return (
    <main className="main">
      <h2 className="section-heading">Management ERP Portal</h2>

      {!loggedIn ? (
        <div className="portal-box">
          <h3 style={{ color: "#ffd700", marginTop: 0 }}>🏛️ Management Login</h3>
          <input
            type="text"
            placeholder="Management / Admin ID"
            value={adminId}
            onChange={(e) => setAdminId(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <br />
          <button onClick={handleLogin}>Login to Management Portal</button>
        </div>
      ) : (
        <div className="portal-box" style={{ textAlign: "left" }}>
          <h3 style={{ color: "#00ff88", marginTop: 0, textAlign: "center" }}>
            ✅ Management Dashboard — {adminId}
          </h3>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "center", margin: "12px 0" }}>
            {["fees", "approvals", "updates", "reports"].map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                style={{
                  padding: "6px 14px",
                  borderRadius: "16px",
                  background: tab === t ? "#ffd700" : "rgba(255,215,0,0.15)",
                  color: tab === t ? "#001026" : "#ffd700",
                  border: "1px solid #ffd700",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                {t.toUpperCase()}
              </button>
            ))}
          </div>

          {tab === "fees" && (
            <div className="portal-result">
              <strong>🧾 Fee Receipt Verification</strong><br />
              <input
                type="text"
                placeholder="Receipt No (e.g. AMR-2026-101)"
                value={receiptNo}
                onChange={(e) => setReceiptNo(e.target.value)}
                style={{ width: "90%", margin: "6px 0" }}
              />
              <input
                type="text"
                placeholder="Student Roll No"
                value={roll}
                onChange={(e) => setRoll(e.target.value)}
                style={{ width: "90%", margin: "6px 0" }}
              />
              <button onClick={verifyReceipt} style={{ marginTop: "8px" }}>
                Verify Receipt
              </button>

              {receipt && (
                <div style={{ marginTop: "12px" }}>
                  <strong>Receipt No:</strong> {receipt.receiptNo}<br />
                  <strong>Date:</strong> {receipt.date}<br />
                  <strong>Roll No:</strong> {receipt.roll}<br />
                  <strong>Branch:</strong> {receipt.branch}<br />
                  <strong>Total Paid:</strong> {receipt.totalPaid}<br />
                  <strong>Status:</strong> <span style={{ color: "#00ff88" }}>{receipt.status}</span>
                </div>
              )}
            </div>
          )}

          {tab === "approvals" && (
            <div className="portal-result">
              <strong>Management Approvals:</strong><br />
              • Scholarship / Fee Reimbursement Requests<br />
              • Faculty Leave &amp; OD Approvals<br />
              • Student Admissions &amp; Document Verification
            </div>
          )}

          {tab === "updates" && (
            <div className="portal-result">
              <strong>Official College Updates:</strong><br />
              • Fee Payment Deadlines<br />
              • Faculty &amp; Student ERP Announcements<br />
              • Sports &amp; Cultural Events Updates
            </div>
          )}

          {tab === "reports" && (
            <div className="portal-result">
              <strong>ERP Reports:</strong><br />
              • Engineering, Polytechnic &amp; Pharmacy Departments<br />
              • Faculty Count, Student Strength &amp; Attendance<br />
              • Fee Collection &amp; Scholarship Summary
            </div>
          )}

          <button onClick={() => setLoggedIn(false)} style={{ marginTop: "18px" }}>
            Logout
          </button>
        </div>
      )}
    </main>
  );
}

export default Management;