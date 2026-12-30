import React from "react";

function About() {
  return (
    <main className="main">
      <h2 className="section-heading">
        About Atluri Mallikarjuna Reddy Memorial College
      </h2>
      <p style={{ textAlign: "center", fontSize: "18px", maxWidth: "850px", margin: "0 auto 35px" }}>
        Located at Mastan Reddy Nagar, Petlurivaripalem (Po.), Narasaraopet (Md.),
        Palnadu District, Andhra Pradesh – 522601, managed by{" "}
        <strong>A.M. Reddy Educational Society</strong>.
      </p>

      <div className="center-table-section">
        <h2 className="section-heading">History</h2>
        <p>20+ years of service in technical and pharmacy education for rural and regional students.</p>

        <h2 className="section-heading">Vision & Mission</h2>
        <p>To provide quality technical education and empower students for industry and society.</p>

        <h2 className="section-heading">Chairman's Message</h2>
        <p>Sri. Atluri Srinivasa Reddy, Chairman & President, A.M. Reddy Educational Society.</p>

        <h2 className="section-heading">Principal's Message</h2>
        <p>Dr. Ch. Mallikarjun, Principal, College of Engineering.</p>

        <h2 className="section-heading">College Life</h2>
        <p>Vibrant campus with cultural events, sports, and student clubs.</p>

        <h2 className="section-heading">Infrastructure</h2>
        <p>Modern labs, library, seminar halls, and transport facilities.</p>

        <h2 className="section-heading">Society & Governance</h2>
        <table className="mild-table">
          <tbody>
            <tr><td className="mild-role">Chairman & President:</td><td>Sri. Atluri Srinivasa Reddy</td></tr>
            <tr><td className="mild-role">Secretary & Correspondent:</td><td>Smt. Atluri Santhi Srinivas Reddy</td></tr>
            <tr><td className="mild-role">Institutions:</td><td>Engineering & Technology | Pharmacy | Polytechnic (Diploma)</td></tr>
          </tbody>
        </table>

        <h2 className="section-heading">Accreditation (NAAC/NBA)</h2>
        <p>Institution is committed to NAAC and NBA accreditation standards for quality education.</p>
      </div>
    </main>
  );
}

export default About;