import React from "react";

function Academics() {
  return (
    <main className="main">
      <h2 className="section-heading">Academics — Detailed Branches</h2>

      <div className="center-table-section">
        <h3 className="section-heading">Engineering (B.Tech)</h3>
        <table className="mild-table">
          <tbody>
            <tr><td className="mild-role">CSE:</td><td>Programming, AI/ML, Data Science, Web & Cloud Computing labs.</td></tr>
            <tr><td className="mild-role">ECE:</td><td>VLSI, Embedded Systems, Communication & Signal Processing labs.</td></tr>
            <tr><td className="mild-role">EEE:</td><td>Power Systems, Electrical Machines, Control Systems labs.</td></tr>
            <tr><td className="mild-role">Mechanical:</td><td>Thermal, CAD/CAM, Manufacturing & Workshop labs.</td></tr>
            <tr><td className="mild-role">Civil:</td><td>Surveying, Structural, Environmental & CAD labs.</td></tr>
          </tbody>
        </table>
      </div>

      <div className="center-table-section">
        <h3 className="section-heading">Polytechnic (Diploma)</h3>
        <table className="mild-table">
          <tbody>
            <tr><td className="mild-role">Civil:</td><td>Construction practice, surveying, CAD drawings.</td></tr>
            <tr><td className="mild-role">Mechanical:</td><td>Workshop practice, machine tools, CAD/CAM.</td></tr>
            <tr><td className="mild-role">EEE:</td><td>Electrical wiring, motors, power electronics.</td></tr>
            <tr><td className="mild-role">ECE:</td><td>Electronics circuits, communication systems.</td></tr>
            <tr><td className="mild-role">CSE:</td><td>Computer fundamentals, programming, networking.</td></tr>
          </tbody>
        </table>
      </div>

      <div className="center-table-section">
        <h3 className="section-heading">Pharmacy</h3>
        <table className="mild-table">
          <tbody>
            <tr><td className="mild-role">B.Pharm:</td><td>Pharmaceutics, Pharmacology, Pharmacognosy, Pharmaceutical Analysis, Hospital Pharmacy.</td></tr>
            <tr><td className="mild-role">Pharm.D:</td><td>Clinical Pharmacy, Pharmacy Practice, Pharmacotherapeutics.</td></tr>
            <tr><td className="mild-role">Labs:</td><td>Dedicated pharmaceutics, pharmacology, chemistry, and analysis labs.</td></tr>
          </tbody>
        </table>
      </div>

      <div className="center-table-section">
        <h3 className="section-heading">Additional Academic Facilities</h3>
        <table className="mild-table">
          <tbody>
            <tr><td className="mild-role">Library:</td><td>Digital & reference library with journals and e-resources.</td></tr>
            <tr><td className="mild-role">Computer Centers:</td><td>High-speed internet, programming & simulation labs.</td></tr>
            <tr><td className="mild-role">Seminar Halls:</td><td>Guest lectures, workshops, project presentations.</td></tr>
            <tr><td className="mild-role">Exam Cell:</td><td>Internal assessments and university exam coordination.</td></tr>
          </tbody>
        </table>
      </div>
    </main>
  );
}

export default Academics;