import React from "react";

function Achievements() {
  return (
    <main className="main">
      <h2 className="section-heading">Achievements & Milestones</h2>

      <div className="principals-container">
        <article className="card">
          <h3>Academic Excellence</h3>
          <p>Consistent university ranks, high pass percentages, and top placements in engineering and pharmacy.</p>
        </article>
        <article className="card">
          <h3>Sports Achievements</h3>
          <p>Inter-college cricket champions, district-level throwball winners, and state-level participants.</p>
        </article>
        <article className="card">
          <h3>Cultural Achievements</h3>
          <p>Annual day showcases, Freshers Day performances, Sankranti festivals, and community service drives.</p>
        </article>
      </div>

      <div className="center-table-section">
        <h2 className="section-heading">Accreditation</h2>
        <table className="mild-table">
          <tbody>
            <tr><td className="mild-role">NAAC:</td><td>Committed to NAAC accreditation standards for quality education</td></tr>
            <tr><td className="mild-role">NBA:</td><td>NBA accreditation for eligible engineering programs</td></tr>
          </tbody>
        </table>

        <h2 className="section-heading">Major Milestones</h2>
        <table className="mild-table">
          <tbody>
            <tr><td className="mild-role">20+ Years of Service:</td><td>Serving rural and regional students with quality technical & pharmacy education</td></tr>
            <tr><td className="mild-role">Placements:</td><td>Students placed in IT, core engineering, healthcare, and pharmaceutical companies</td></tr>
            <tr><td className="mild-role">Infrastructure:</td><td>Modern campus at Mastan Reddy Nagar, Petlurivaripalem, Narasaraopet</td></tr>
            <tr><td className="mild-role">Industry Interaction:</td><td>Workshops, seminars, and industrial visits every semester</td></tr>
            <tr><td className="mild-role">Research & Projects:</td><td>Student innovation projects and department-level research activities</td></tr>
            <tr><td className="mild-role">Community Service:</td><td>Health awareness camps, blood donation drives, and rural outreach programs</td></tr>
          </tbody>
        </table>
      </div>
    </main>
  );
}

export default Achievements;