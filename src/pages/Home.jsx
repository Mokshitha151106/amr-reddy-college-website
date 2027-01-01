import React, { useState } from "react";

function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const sidebarItems = [
    { title: "History", text: "20+ years of service in technical and pharmacy education for rural and regional students." },
    { title: "Vision & Mission", text: "To provide quality technical education and empower students for industry and society." },
    { title: "College Life", text: "Vibrant campus with cultural events, sports, and student clubs." },
    { title: "Infrastructure", text: "Modern labs, library, seminar halls, and transport facilities." },
    { title: "Society & Governance", text: "Managed by A.M. Reddy Educational Society with Chairman Sri. Atluri Srinivasa Reddy." },
    { title: "Accreditation (NAAC/NBA)", text: "Institution is committed to NAAC and NBA accreditation standards for quality education." },
  ];

  return (
    <main className="main">
      <p style={{ textAlign: "center", fontSize: "18px", maxWidth: "850px", margin: "0 auto 30px" }}>
        Established under A.M. Reddy Educational Society, we offer Engineering, Polytechnic (Diploma),
        and Pharmacy programs with modern labs, experienced faculty, and vibrant campus life.
      </p>

      <div style={{ textAlign: "center", marginBottom: "30px" }}>
        <button className="sidebar-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
          {sidebarOpen ? "Close More Info" : "More About College"}
        </button>
      </div>

      {sidebarOpen && (
        <div className="sidebar-drawer">
          <h3>Explore More</h3>
          <ul>
            {sidebarItems.map((item) => (
              <li key={item.title}>
                <strong>{item.title}:</strong> {item.text}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="principals-container">
        <article className="card">
          <h3>Engineering Programs</h3>
          <p>B.Tech in CSE, ECE, EEE, Mechanical, and Civil with advanced labs and placement training.</p>
        </article>
        <article className="card">
          <h3>Polytechnic (Diploma)</h3>
          <p>Hands-on diploma programs building strong technical foundations for industry.</p>
        </article>
        <article className="card">
          <h3>Pharmacy Programs</h3>
          <p>B.Pharm and Pharm.D with dedicated pharmaceutics and pharmacology labs.</p>
        </article>
      </div>

      <div className="center-table-section">
        <h2 className="section-heading">Campus Facilities</h2>
        <table className="mild-table">
          <tbody>
            <tr><td className="mild-role">Labs:</td><td>Modern engineering, pharmacy, and computer laboratories</td></tr>
            <tr><td className="mild-role">Library:</td><td>Digital and reference library with e-resources</td></tr>
            <tr><td className="mild-role">Sports:</td><td>Cricket, Throwball, Volleyball, and more</td></tr>
            <tr><td className="mild-role">Campus Life:</td><td>Cultural festivals, events, and student clubs</td></tr>
            <tr><td className="mild-role">Bus Transportation:</td><td>College transportation facility for students. Contact the college office for route and availability details.</td></tr>
          </tbody>
        </table>

        <section className="transport-section" aria-labelledby="transport-heading" style={{ margin: "36px auto", maxWidth: "900px", padding: "22px", borderRadius: "14px", background: "var(--card-bg, #f7f9fc)", border: "1px solid var(--border-color, #dce3eb)" }}>
          <h2 className="section-heading" id="transport-heading">Bus Stand to College – Google Maps</h2>
          <p style={{ textAlign: "center", margin: "0 auto 18px", maxWidth: "680px" }}>
            Find directions from Narasaraopet Bus Stand to A.M. Reddy Memorial College of Engineering and Technology.
          </p>
          <div style={{ width: "100%", height: "360px", overflow: "hidden", borderRadius: "10px" }}>
            <iframe
              title="Google Maps directions from Narasaraopet Bus Stand to A.M. Reddy College"
              src="https://www.google.com/maps?output=embed&saddr=Narasaraopet+Bus+Stand&daddr=A.M.+Reddy+Memorial+College+of+Engineering+and+Technology,+Narasaraopet"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <p style={{ textAlign: "center", margin: "18px 0 0" }}>
            <a
              href="https://www.google.com/maps/dir/?api=1&origin=Narasaraopet%20Bus%20Stand&destination=A.M.%20Reddy%20Memorial%20College%20of%20Engineering%20and%20Technology%2C%20Narasaraopet&travelmode=driving"
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: "inline-block", padding: "11px 20px", borderRadius: "8px", textDecoration: "none", fontWeight: 600, background: "var(--primary-color, #174ea6)", color: "#fff" }}
            >
              Open Directions in Google Maps
            </a>
          </p>
        </section>

        <h2 className="section-heading">Quick Stats</h2>
        <table className="mild-table">
          <tbody>
            <tr><td className="mild-role">Established:</td><td>20+ Years</td></tr>
            <tr><td className="mild-role">Programs:</td><td>Engineering, Diploma, Pharmacy</td></tr>
            <tr><td className="mild-role">Placements:</td><td>IT, Core Engineering, Healthcare, Pharma</td></tr>
            <tr><td className="mild-role">Location:</td><td>Narasaraopet, Palnadu District, AP</td></tr>
          </tbody>
        </table>

        <h2 className="section-heading">Placements</h2>
        <p style={{ textAlign: "center", fontSize: "16px", maxWidth: "700px", margin: "0 auto 30px" }}>
          Students are placed in IT, core engineering, healthcare, and pharmaceutical companies across India.
        </p>

        <section className="memories-section" aria-labelledby="memories-heading">
          <p className="memories-eyebrow">LIFE • LEARNING • CELEBRATIONS</p>
          <h2 className="section-heading" id="memories-heading">College Memories</h2>
          <p className="memories-intro">A glimpse of the moments that make campus life special — celebrations, friendships, sports and shared achievements.</p>
          <div className="memories-grid">
            <figure className="memory-card memory-featured"><img src="/images/event_annualday.jpg" alt="Annual day celebration at the college" /><figcaption><strong>Annual Day</strong><span>Celebrating talent and togetherness</span></figcaption></figure>
            <figure className="memory-card"><img src="/images/event_fresher.jpg" alt="Freshers celebration at the college" /><figcaption><strong>Freshers</strong><span>New beginnings and new friendships</span></figcaption></figure>
            <figure className="memory-card"><img src="/images/event_sankranti.jpg" alt="Sankranti celebration at the college" /><figcaption><strong>Festivals</strong><span>Traditions and campus joy</span></figcaption></figure>
            <figure className="memory-card"><img src="/images/sports_cricket.jpg" alt="College cricket sports activity" /><figcaption><strong>Sports</strong><span>Team spirit in action</span></figcaption></figure>
          </div>
        </section>

        <h2 className="section-heading">Quick Contact</h2>
        <p style={{ textAlign: "center", fontSize: "16px" }}>
          Phone: 08647-247190 | Email: principal.amreddyengineering@gmail.com
        </p>
      </div>
    </main>
  );
}

export default Home;