import React from "react";

function Sports() {
  return (
    <main className="main">
      <h2 className="section-heading">Sports & Games</h2>

      <div className="principals-container">
        <article className="card">
          <img src="/images/sports_cricket.jpg" alt="Cricket" />
          <h3>Cricket</h3>
          <p>Inter-college cricket tournaments and district-level championships.</p>
        </article>
        <article className="card">
          <img src="/images/sports_throwball.jpg" alt="Throwball" />
          <h3>Throwball</h3>
          <p>District-level winners and state-level participants.</p>
        </article>
        <article className="card">
          <img src="/images/sports_volleyball.jpg" alt="Volleyball" />
          <h3>Volleyball</h3>
          <p>JNTUK Senior Volleyball Championship participants.</p>
        </article>
      </div>

      <div className="center-table-section">
        <h2 className="section-heading">All Sports & Facilities</h2>
        <table className="mild-table">
          <tbody>
            <tr><td className="mild-role">Cricket Ground:</td><td>Outdoor cricket ground for tournaments</td></tr>
            <tr><td className="mild-role">Volleyball Court:</td><td>Outdoor volleyball court</td></tr>
            <tr><td className="mild-role">Throwball Court:</td><td>Outdoor throwball court</td></tr>
            <tr><td className="mild-role">Indoor Games:</td><td>Chess, Carrom, and indoor activities</td></tr>
            <tr><td className="mild-role">Gymnasium:</td><td>Basic fitness facilities</td></tr>
            <tr><td className="mild-role">Annual Tournaments:</td><td>Inter-department sports meets</td></tr>
          </tbody>
        </table>
      </div>
    </main>
  );
}

export default Sports;