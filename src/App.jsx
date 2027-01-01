import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Chatbot from "./components/Chatbot";
import "./index.css";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Academics from "./pages/Academics";
import Achievements from "./pages/Achievements";
import Sports from "./pages/Sports";
import Events from "./pages/Events";
import Faculty from "./pages/Faculty";
import Management from "./pages/Management";
import Student from "./pages/Student";

const navigationItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
  { to: "/academics", label: "Academics" },
  { to: "/faculty", label: "Faculty" },
  { to: "/management", label: "Management" },
  { to: "/student", label: "Student" },
  { to: "/achievements", label: "Achievements" },
  { to: "/sports", label: "Sports" },
  { to: "/events", label: "Events & Culture" },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("amr-college-theme") || "dark";
    } catch {
      return "dark";
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("amr-college-theme", theme);
    } catch {
      // The selected theme still works when browser storage is unavailable.
    }
  }, [theme]);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <BrowserRouter>
      <nav className={`navbar${menuOpen ? " navbar-open" : ""}`} aria-label="Main navigation">
        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="menu-toggle-icon" aria-hidden="true">{menuOpen ? "✕" : "☰"}</span>
          <span className="menu-toggle-label">{menuOpen ? "Close" : "Menu"}</span>
        </button>

        <div className="navbar-links" id="primary-navigation">
          {navigationItems.map((item) => (
            <Link key={item.to} to={item.to} onClick={closeMenu}>
              {item.label}
            </Link>
          ))}
        </div>

        <button
          className="theme-toggle"
          type="button"
          onClick={() => setTheme((current) => current === "dark" ? "light" : "dark")}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
        >
          <span aria-hidden="true">{theme === "dark" ? "☀" : "☾"}</span>
          <span>{theme === "dark" ? "Light mode" : "Dark mode"}</span>
        </button>
      </nav>

      <Header />

      <aside className="contact-rail" aria-label="College contact shortcuts">
        <div className="contact-rail-title">CONTACT</div>
        <a className="contact-rail-link call" href="tel:+919550254554" aria-label="Call college admissions and general enquiry">☎ <span>Call</span></a>
        <a className="contact-rail-link whatsapp" href="https://wa.me/919550254554" target="_blank" rel="noreferrer" aria-label="Open WhatsApp chat with college enquiry number">◉ <span>WhatsApp</span></a>
        <a className="contact-rail-number" href="tel:+919550254554">+91 95502 54554</a>
      </aside>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/academics" element={<Academics />} />
        <Route path="/faculty" element={<Faculty />} />
        <Route path="/management" element={<Management />} />
        <Route path="/student" element={<Student />} />
        <Route path="/achievements" element={<Achievements />} />
        <Route path="/sports" element={<Sports />} />
        <Route path="/events" element={<Events />} />
      </Routes>

      <Footer />
      <Chatbot />
    </BrowserRouter>
  );
}

export default App;
