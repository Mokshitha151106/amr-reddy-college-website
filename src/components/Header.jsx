import React, { useEffect, useRef, useState } from "react";
import { getUpdates } from "../services/api";

function Header() {
  const titleRef = useRef(null);
  const [updateIndex, setUpdateIndex] = useState(0);
  const [liveTime, setLiveTime] = useState("");
  const [updates, setUpdates] = useState([
    "🎓 A.M. Reddy Memorial College of Engineering & Technology is an AUTONOMOUS Institution",
  ]);

  // Writing animation on title
  useEffect(() => {
    const el = titleRef.current;
    if (!el) return;
    const fullText = "A.M. Reddy Memorial College of Engineering and Technology";
    el.textContent = "";
    let i = 0;
    const id = setInterval(() => {
      if (i < fullText.length) {
        el.textContent += fullText.charAt(i);
        i++;
      } else clearInterval(id);
    }, 38);
    return () => clearInterval(id);
  }, []);

  // Live clock
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setLiveTime(`🗓 ${now.toLocaleDateString()} | ⏰ ${now.toLocaleTimeString()}`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  // Real-time updates from MySQL (every 10s)
  useEffect(() => {
    const load = async () => {
      try {
        const data = await getUpdates();
        if (Array.isArray(data) && data.length > 0) {
          setUpdates(data.map((u) => u.text));
        }
      } catch {
        // fallback remains
      }
    };
    load();
    const id = setInterval(load, 10000);
    return () => clearInterval(id);
  }, []);

  // Rotate notices every 4s
  useEffect(() => {
    if (!updates.length) return;
    const id = setInterval(() => {
      setUpdateIndex((p) => (p + 1) % updates.length);
    }, 4000);
    return () => clearInterval(id);
  }, [updates]);

  return (
    <>
      {/* Top Autonomous Updates Bar with clear AUTONOMOUS badge */}
      <div className="updates-bar">
        <span className="updates-badge">★ AUTONOMOUS ★</span>
        <span className="updates-text">{updates[updateIndex] || updates[0]}</span>
        <span style={{ color: "#ffd700", fontSize: "13px", marginLeft: "auto", whiteSpace: "nowrap" }}>
          {liveTime}
        </span>
      </div>

      <header className="header">
        <div>
          <h1 className="college-title" ref={titleRef}></h1>
          <p className="subtitle">Official College ERP Portal</p>

          {/* Distinct AUTONOMOUS badge under the title */}
          <span className="autonomous-badge-large">
            ★ AUTONOMOUS INSTITUTION ★
          </span>
        </div>

        {/* Right side: College logo + AUTONOMOUS logo badge */}
        <div style={{ textAlign: "center" }}>
          <img
            className="logo-img"
            src="/images/logo.jpg"
            alt="A.M. Reddy Memorial College Logo"
          />
          <div
            style={{
              marginTop: "6px",
              background: "linear-gradient(135deg, #ffd700, #ffae00)",
              color: "#001026",
              fontWeight: "900",
              fontSize: "11px",
              padding: "4px 8px",
              borderRadius: "6px",
              letterSpacing: "1px",
              boxShadow: "0 0 10px rgba(255,215,0,0.8)",
            }}
          >
            AUTONOMOUS
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;