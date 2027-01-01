import React, { useState, useEffect, useRef } from "react";

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

const COLLEGE_CONTEXT = `
You are the official AI Help Assistant for A.M. Reddy Memorial College of Engineering and Technology (Autonomous), located at Mastan Reddy Nagar, Petlurivaripalem (Po.), Narasaraopet (Md.), Palnadu District, Andhra Pradesh – 522601, India. GPS: 16.178113 N, 80.00589 E.

College Details:
- Managed by: A.M. Reddy Educational Society
- Chairman & President: Sri. Atluri Srinivasa Reddy, Management Office: +91 95502 54554
- Secretary & Correspondent: Smt. Atluri Santhi Srinivas Reddy, Management Office: +91 99891 23388
- Governing Body: Vice President Sri. B. Ramanuja Reddy; Joint Secretary Smt. A. Mahalakshmamma; Treasurer Smt. Vajarala Anasuya; Executive Member & Admin Officer Mrs. Ponnapati Venkata Padmavathi.
- Engineering Principal: Dr. Ch. Mallikarjun, Phone: +91 98664 14252, Email: principal.amreddyengineering@gmail.com
- Polytechnic (Diploma) Principal: Dr. K. Krishna Reddy, Phone: 9989123388, Email: principal.amreddydiploma2013@gmail.com
- Pharmacy Principal: Dr. P. Bhargava Bhushana Rao (Professor & Principal, Dept. of Pharmaceutics), Principal Email: principalamrmcp2004@gmail.com, Office Email: info@amreddypharmacy.co.in, Landline: 08647-247194, 08647-247193, Fax: 08647-247192, Mobile: +91 99598 35065, +91 99598 38989, +91 99850 95050.
- General Enquiries: 08647-247190 | Women Helpline: +91 95502 54554
- Websites: www.amreddyengineering.ac.in | www.amreddypharmacy.co.in

Courses:
- B.Tech (4 years, 8 semesters): CSE, ECE, EEE, Mechanical, Civil
- Polytechnic Diploma (3 years, 6 semesters): Civil, Mechanical, EEE, ECE, CSE
- Pharmacy: B.Pharm (4 years, 8 semesters) & Pharm.D (6 years, 12 semesters)
- Facilities: Digital library, department labs, seminar halls.

Sports: Cricket, Throwball.
Events: Freshers Day, Annual Day, Sankranti & Festivals.
Student Portal: Login with Roll No + DOB to view all details.
Faculty Portal: Login to upload marks, attendance, and study materials.
Management Portal: Fee receipts, approvals, and live college updates.

Answer briefly, politely, and accurately using only the above college information. If asked something unrelated, politely say you can only answer questions about A.M. Reddy Memorial College.
`;

// Local fallback answers in case Gemini API is blocked/404
const LOCAL_ANSWERS = [
  { keys: ["principal", "mallikarjun"], text: "🎓 Engineering Principal: Dr. Ch. Mallikarjun\nPhone: +91 98664 14252\nEmail: principal.amreddyengineering@gmail.com" },
  { keys: ["diploma", "polytechnic", "krishna reddy"], text: "🎓 Polytechnic (Diploma) Principal: Dr. K. Krishna Reddy\nPhone: 9989123388\nEmail: principal.amreddydiploma2013@gmail.com" },
  { keys: ["pharmacy", "bhargava", "pharm.d", "b.pharm"], text: "💊 Pharmacy Principal: Dr. P. Bhargava Bhushana Rao\nEmail: principalamrmcp2004@gmail.com\nOffice: info@amreddypharmacy.co.in\nLandline: 08647-247194, 08647-247193\nMobile: +91 99598 35065, +91 99598 38989" },
  { keys: ["chairman", "president", "srinivasa reddy"], text: "🏛️ Chairman & President: Sri. Atluri Srinivasa Reddy\nManagement Office: +91 95502 54554" },
  { keys: ["secretary", "correspondent", "santhi"], text: "🏛️ Secretary & Correspondent: Smt. Atluri Santhi Srinivas Reddy\nManagement Office: +91 99891 23388" },
  { keys: ["management", "governing", "fees", "admission"], text: "🏛️ Management: Chairman Sri. Atluri Srinivasa Reddy | Secretary Smt. Atluri Santhi Srinivas Reddy\nAdmissions/Office: +91 95502 54554, +91 99891 23388, +91 98664 14252" },
  { keys: ["course", "cse", "ece", "eee", "mechanical", "civil", "b.tech", "btech", "branches", "academics"], text: "📚 Courses: B.Tech (CSE, ECE, EEE, Mechanical, Civil), Polytechnic Diploma (Civil, Mechanical, EEE, ECE, CSE), Pharmacy (B.Pharm, Pharm.D)." },
  { keys: ["sports", "cricket", "throwball"], text: "🏅 Sports: Cricket & Throwball. Inter-college champions and district-level winners." },
  { keys: ["event", "fresher", "annual day", "sankranti", "culture"], text: "🎭 Events: Freshers Day, Annual Day, Sankranti & Festivals." },
  { keys: ["address", "location", "map", "narasaraopet"], text: "📍 Address: Mastan Reddy Nagar, Petlurivaripalem (Po.), Narasaraopet (Md.), Palnadu District, AP – 522601.\nGPS: 16.178113 N, 80.00589 E" },
  { keys: ["contact", "phone", "email", "helpline"], text: "📞 General Enquiries: 08647-247190 | Women Helpline: +91 95502 54554\nWebsites: www.amreddyengineering.ac.in | www.amreddypharmacy.co.in" },
  { keys: ["student", "result", "portal", "dob"], text: "🎓 Student Portal: Login with Roll Number + DOB (DD-MM-YYYY) to view Personal details, Marks, Attendance, Fees, Timetable & Study Materials." },
  { keys: ["faculty", "teacher", "attendance", "marks"], text: "👨‍🏫 Faculty Portal: Login to upload internal marks, mark attendance, and upload study materials." },
  { keys: ["college", "name", "about", "autonomous"], text: "🏫 A.M. Reddy Memorial College of Engineering and Technology (Autonomous), managed by A.M. Reddy Educational Society, Narasaraopet, Palnadu District, AP – 522601." },
];

function getLocalReply(userText) {
  const lower = userText.toLowerCase();
  for (const item of LOCAL_ANSWERS) {
    if (item.keys.some((k) => lower.includes(k))) return item.text;
  }
  return "🎓 A.M. Reddy Memorial College of Engineering and Technology (Autonomous) offers B.Tech, Diploma & Pharmacy. Ask about Principals, Management, Courses, Sports, Events, Address, Contact, Student Portal, or Faculty Portal.";
}

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "🎓 Hello! I'm your College Assistant 🤖. Ask me anything about A.M. Reddy Memorial College — courses, principals, management, results, fee receipts, sports, events, or address!",
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const chatEndRef = useRef(null);

  const quickTopics = [
    "Principals",
    "Management",
    "Courses",
    "Admissions",
    "Results",
    "Fee Receipt",
    "Sports",
    "Events",
    "Address",
    "Contact",
  ];

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing, open]);

  const askGemini = async (userText) => {
    if (!GEMINI_API_KEY) {
      return getLocalReply(userText);
    }

    // Active Gemini models (404-safe fallback chain)
    const models = [
      "gemini-2.5-flash",
      "gemini-3.6-flash",
      "gemini-2.5-pro",
      "gemini-3-flash",
    ];

    for (const model of models) {
      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "x-goog-api-key": GEMINI_API_KEY,
            },
            body: JSON.stringify({
              contents: [
                {
                  role: "user",
                  parts: [{ text: `${COLLEGE_CONTEXT}\n\nUser Question: ${userText}` }],
                },
              ],
            }),
          }
        );

        const data = await res.json();

        if (!res.ok) {
          console.error(`Gemini error (${model}):`, data);
          continue;
        }

        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) return text;
      } catch (err) {
        console.error(`Gemini fetch failed (${model}):`, err);
      }
    }

    // If all Gemini models failed, still answer using local college data
    return getLocalReply(userText);
  };

  const handleSend = async (customText) => {
    const text = (customText || input).trim();
    if (!text) return;

    setMessages((prev) => [...prev, { sender: "user", text }]);
    setInput("");
    setTyping(true);

    const reply = await askGemini(text);
    setMessages((prev) => [...prev, { sender: "bot", text: reply }]);
    setTyping(false);
  };

  // Auto-clear conversation after 5 minutes
  useEffect(() => {
    if (!open) return;
    const autoReset = setTimeout(() => {
      setMessages([
        {
          sender: "bot",
          text: "🎓 Welcome back! I'm your College Assistant 🤖. Ask me anything about A.M. Reddy Memorial College.",
        },
      ]);
    }, 300000);
    return () => clearTimeout(autoReset);
  }, [messages, open]);

  return (
    <div className="chatbot-wrapper">
      {open && (
        <div
          className="chatbox"
          style={{ display: "flex", flexDirection: "column", maxHeight: "470px" }}
        >
          <div style={{ marginBottom: "8px" }}>
            <h4 style={{ margin: 0 }}>🎓 College Bot 🤖</h4>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "5px", marginBottom: "8px" }}>
            {quickTopics.map((t) => (
              <button
                key={t}
                onClick={() => handleSend(t)}
                style={{
                  width: "auto",
                  margin: 0,
                  padding: "3px 8px",
                  fontSize: "12px",
                  background: "rgba(255,215,0,0.15)",
                  border: "1px solid #ffd700",
                  color: "#ffd700",
                  borderRadius: "12px",
                  cursor: "pointer",
                }}
              >
                {t}
              </button>
            ))}
          </div>

          <div
            style={{
              flex: 1,
              overflowY: "auto",
              maxHeight: "260px",
              padding: "6px",
              background: "rgba(0,0,0,0.35)",
              borderRadius: "8px",
              marginBottom: "8px",
            }}
          >
            {messages.map((msg, idx) => (
              <div
                key={idx}
                style={{
                  margin: "6px 0",
                  textAlign: msg.sender === "user" ? "right" : "left",
                }}
              >
                <span
                  style={{
                    display: "inline-block",
                    padding: "8px 12px",
                    borderRadius: "10px",
                    maxWidth: "90%",
                    whiteSpace: "pre-line",
                    fontSize: "14px",
                    lineHeight: "1.45",
                    background:
                      msg.sender === "user"
                        ? "#ffd700"
                        : "rgba(0, 255, 255, 0.12)",
                    color: msg.sender === "user" ? "#001026" : "#ffffff",
                    border:
                      msg.sender === "user"
                        ? "none"
                        : "1px solid rgba(0,255,255,0.4)",
                  }}
                >
                  {msg.text}
                </span>
              </div>
            ))}

            {typing && (
              <div style={{ textAlign: "left", margin: "6px 0" }}>
                <span
                  style={{
                    display: "inline-block",
                    padding: "6px 12px",
                    borderRadius: "10px",
                    background: "rgba(0, 255, 255, 0.12)",
                    color: "#00ffff",
                    fontSize: "13px",
                  }}
                >
                  Bot is typing... 💬
                </span>
              </div>
            )}
            <div ref={chatEndRef}></div>
          </div>

          <div style={{ display: "flex", gap: "6px" }}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ask about college..."
              style={{
                flex: 1,
                padding: "8px 10px",
                borderRadius: "6px",
                border: "1px solid #ffd700",
                background: "rgba(0,15,35,0.8)",
                color: "#ffffff",
                fontSize: "14px",
                outline: "none",
              }}
            />
            <button
              onClick={() => handleSend()}
              style={{
                width: "auto",
                margin: 0,
                padding: "8px 12px",
                background: "#ffd700",
                color: "#001026",
                border: "none",
                borderRadius: "6px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              Send
            </button>
          </div>
        </div>
      )}

      <button
        className="chat-toggle"
        onClick={() => setOpen(!open)}
        title="College Help Bot"
      >
        {open ? "✖" : "💬"}
      </button>
    </div>
  );
}

export default Chatbot;