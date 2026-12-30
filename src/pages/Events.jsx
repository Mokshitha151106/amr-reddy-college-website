import { useEffect, useState } from "react";

function Events() {
  const [nextEvent, setNextEvent] = useState("");

  useEffect(() => {
    const now = new Date();
    const year = now.getFullYear();
    setNextEvent(`🎉 Upcoming: Freshers Day & Annual Day ${year} — Stay tuned for dates!`);
  }, []);

  return (
    <main className="main">
      <h2 className="section-heading">Events & Culture</h2>

      <p style={{ textAlign: "center", fontSize: "18px", color: "#ffd700", marginBottom: "30px" }}>
        {nextEvent}
      </p>

      <div className="principals-container">
        <article className="card">
          <img src="/images/event_fresher.jpg" alt="Freshers Day" />
          <h3>Freshers Day</h3>
          <p>Welcome event for new students with cultural performances.</p>
        </article>
        <article className="card">
          <img src="/images/event_annualday.jpg" alt="Annual Day" />
          <h3>Annual Day</h3>
          <p>Prize distribution, speeches, and cultural showcases.</p>
        </article>
        <article className="card">
          <img src="/images/event_sankranti.jpg" alt="Sankranti" />
          <h3>Sankranti & Festivals</h3>
          <p>Traditional celebrations with rangoli and food stalls.</p>
        </article>
      </div>

      <div className="center-table-section">
        <h2 className="section-heading">All Events Conducted</h2>
        <table className="mild-table">
          <tbody>
            <tr><td className="mild-role">Freshers Day:</td><td>Welcome event for new students</td></tr>
            <tr><td className="mild-role">Annual Day:</td><td>Prize distribution and cultural showcases</td></tr>
            <tr><td className="mild-role">Sankranti:</td><td>Traditional festival celebrations</td></tr>
            <tr><td className="mild-role">Sports Day:</td><td>Inter-college sports competitions</td></tr>
            <tr><td className="mild-role">Cultural Fest:</td><td>Music, dance, and drama performances</td></tr>
            <tr><td className="mild-role">Health Camps:</td><td>Community health awareness programs</td></tr>
          </tbody>
        </table>
      </div>
    </main>
  );
}

export default Events;