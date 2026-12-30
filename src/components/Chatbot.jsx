import React, { useState } from "react";

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [reply, setReply] = useState("");

  const answers = {
    admissions: "Admissions are open for Engineering, Diploma, and Pharmacy. Contact: +91 95502 54554.",
    courses: "We offer B.Tech (CSE, ECE, EEE, Mechanical, Civil), Diploma, B.Pharm, and Pharm.D.",
    contact: "Call 08647-247190 or email principal.amreddyengineering@gmail.com.",
    address: "Vinukonda Road, Petlurivaripalem, Narasaraopet, Palnadu District, AP – 522601.",
  };

  return (
    <div className="chatbot-wrapper">
      {open && (
        <div className="chatbox">
          <h4>Ask Me</h4>
          {Object.keys(answers).map((key) => (
            <button key={key} onClick={() => setReply(answers[key])}>
              {key.charAt(0).toUpperCase() + key.slice(1)}
            </button>
          ))}
          {reply && <p className="chat-reply">{reply}</p>}
        </div>
      )}
      <button className="chat-toggle" onClick={() => setOpen(!open)}>
        {open ? "×" : "💬"}
      </button>
    </div>
  );
}

export default Chatbot;