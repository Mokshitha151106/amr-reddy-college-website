import React from "react";

function Contact() {
  return (
    <main className="main">
      <h2 className="section-heading">Contact Directory & Principals</h2>

      <h3 className="section-heading">Society & Management</h3>
      <div className="leadership-container">
        <article className="card">
          <h3>Chairman & President</h3>
          <img src="/images/chairman.jpg" alt="Sri. Atluri Srinivasa Reddy" />
          <p>
            <strong>Sri. Atluri Srinivasa Reddy</strong><br />
            Chairman & President<br />
            A.M. Reddy Educational Society<br />
            Management Office: +91 95502 54554
          </p>
        </article>
        <article className="card">
          <h3>Secretary & Correspondent</h3>
          <img src="/images/secretary.jpg" alt="Smt. Atluri Santhi Srinivas Reddy" />
          <p>
            <strong>Smt. Atluri Santhi Srinivas Reddy</strong><br />
            Secretary & Correspondent<br />
            Oversees Administration across Engineering & Pharmacy<br />
            Management Office: +91 99891 23388
          </p>
        </article>
      </div>

      <h3 className="section-heading">Our Principals</h3>
      <div className="principals-container">
        <article className="card">
          <h3>Engineering</h3>
          <img src="/images/principal_engineering.jpg" alt="Dr. Ch. Mallikarjun" />
          <p>
            <strong>Dr. Ch. Mallikarjun</strong><br />
            Principal, College of Engineering<br />
            Phone: +91 98664 14252<br />
            Email: principal.amreddyengineering@gmail.com
          </p>
        </article>
        <article className="card">
          <h3>Polytechnic (Diploma)</h3>
          <img src="/images/principal_diploma.jpg" alt="Dr. K. Krishna Reddy" />
          <p>
            <strong>Dr. K. Krishna Reddy</strong><br />
            Principal, Polytechnic (Diploma)<br />
            Phone: 9989123388<br />
            Email: principal.amreddydiploma2013@gmail.com
          </p>
        </article>
        <article className="card">
          <h3>Pharmacy</h3>
          <img src="/images/principal_pharmacy.jpg" alt="Dr. P. Bhargava Bhushana Rao" />
          <p>
            <strong>Dr. P. Bhargava Bhushana Rao</strong><br />
            Professor & Principal, Dept. of Pharmaceutics<br />
            A.M. Reddy Memorial College of Pharmacy<br />
            Principal's Email: principalamrmcp2004@gmail.com
          </p>
        </article>
      </div>

      <div className="center-table-section">
        <h2 className="section-heading">Governing Body Members</h2>
        <table className="mild-table">
          <tbody>
            <tr><td className="mild-role">Chairman & President:</td><td>Sri. Atluri Srinivasa Reddy</td></tr>
            <tr><td className="mild-role">Secretary & Correspondent:</td><td>Smt. Atluri Santhi Srinivas Reddy</td></tr>
            <tr><td className="mild-role">Vice President:</td><td>Sri. B. Ramanuja Reddy</td></tr>
            <tr><td className="mild-role">Joint Secretary:</td><td>Smt. A. Mahalakshmamma</td></tr>
            <tr><td className="mild-role">Treasurer:</td><td>Smt. Vajarala Anasuya</td></tr>
            <tr><td className="mild-role">Executive Member & Administrative Officer:</td><td>Mrs. Ponnapati Venkata Padmavathi</td></tr>
          </tbody>
        </table>

        <h3 className="section-heading">Direct Management Contact</h3>
        <table className="mild-table">
          <tbody>
            <tr><td className="mild-role">Campus Location:</td><td>Vinukonda Road, Petlurivaripalem, Narasaraopet, Palnadu District, AP – 522601</td></tr>
            <tr><td className="mild-role">Management / Admission Office:</td><td>+91 95502 54554, +91 99891 23388, +91 98664 14252</td></tr>
            <tr><td className="mild-role">Official Websites:</td><td>www.amreddyengineering.ac.in | www.amreddypharmacy.co.in</td></tr>
          </tbody>
        </table>
      </div>

      <section id="bus-stand-directions" className="map-section" style={{ marginTop: "36px" }}>
        <h2 className="section-heading">Directions from Narasaraopet Bus Stand</h2>
        <p style={{ textAlign: "center", maxWidth: "700px", margin: "0 auto 18px" }}>
          Get directions to A.M. Reddy Memorial College of Engineering and Technology from Narasaraopet Bus Stand.
        </p>
        <iframe
          src="https://www.google.com/maps?output=embed&saddr=Narasaraopet+Bus+Stand&daddr=A.M.+Reddy+Memorial+College+of+Engineering+and+Technology,+Narasaraopet"
          title="Google Maps directions from Narasaraopet Bus Stand to A.M. Reddy College"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
        <p style={{ textAlign: "center", marginTop: "16px" }}>
          <a href="https://www.google.com/maps/dir/?api=1&origin=Narasaraopet%20Bus%20Stand&destination=A.M.%20Reddy%20Memorial%20College%20of%20Engineering%20and%20Technology%2C%20Narasaraopet&travelmode=driving" target="_blank" rel="noopener noreferrer">
            Open Directions in Google Maps
          </a>
        </p>
      </section>

      <div className="map-section">
        <h2 className="section-heading">Find Us on the Map</h2>
        <iframe
          src="https://www.google.com/maps?q=16.178113,80.00589&z=17&output=embed"
          title="College Location Map"
          loading="lazy"
          allowFullScreen
        ></iframe>
      </div>
    </main>
  );
}

export default Contact;