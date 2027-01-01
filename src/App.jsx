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
  { to: "/", label: "Home" }, { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" }, { to: "/academics", label: "Academics" },
  { to: "/faculty", label: "Faculty" }, { to: "/management", label: "Management" },
  { to: "/student", label: "Student" }, { to: "/achievements", label: "Achievements" },
  { to: "/sports", label: "Sports" }, { to: "/events", label: "Events & Culture" },
];
function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => { try { return localStorage.getItem("amr-college-theme") || "dark"; } catch { return "dark"; } });
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem("amr-college-theme", theme); } catch {}
  }, [theme]);
  useEffect(() => {
    const close = event => { if (event.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  const closeMenu = () => setMenuOpen(false);
  return <BrowserRouter>
    <aside className={`side-navigation${menuOpen ? " side-navigation-open" : ""}`} aria-label="College quick links">
      <div className="side-contact-icons" aria-label="Contact options">
        <a className="side-icon-link" href="tel:+919550254554" aria-label="Call college" title="Call college"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3.5 9 3l2 4.5-1.8 1.8a14 14 0 0 0 5.5 5.5l1.8-1.8 4.5 2-.5 2.4c-.3 1.3-1.5 2.1-2.8 1.9C10.8 18.1 5.9 13.2 4.7 6.3c-.2-1.3.6-2.5 1.9-2.8Z" fill="currentColor"/></svg></a>
        <a className="side-icon-link whatsapp-icon" href="https://wa.me/919550254554" target="_blank" rel="noreferrer" aria-label="WhatsApp college" title="WhatsApp college"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5a9.2 9.2 0 0 0-7.9 13.9L3 21l4.8-1.1A9.2 9.2 0 1 0 12 2.5Zm0 16.7a7.5 7.5 0 0 1-3.8-1l-.3-.2-2.8.7.7-2.7-.2-.3A7.5 7.5 0 1 1 12 19.2Zm4.1-5.6c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.8c-.1.2-.3.2-.5.1a6.2 6.2 0 0 1-3.1-2.7c-.2-.3.2-.3.6-1.1.1-.2 0-.3 0-.5l-.7-1.7c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.8.8-1 1.9-.7 2.9.5 1.6 2.7 4.2 5.3 5.2 1.9.8 2.7.8 3.7.6.6-.1 1.4-.6 1.6-1.2.2-.6.2-1.1.1-1.2-.1-.1-.3-.2-.5-.3Z" fill="currentColor"/></svg></a>
      </div>
      <button className="side-menu-toggle" type="button" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen(open => !open)}><span aria-hidden="true">{menuOpen ? "✕" : "☰"}</span><span className="menu-toggle-label">{menuOpen ? "Close" : "Menu"}</span></button>
      <nav className="side-menu-links" id="primary-navigation" aria-label="Main navigation">{navigationItems.map(item => <Link key={item.to} to={item.to} onClick={closeMenu}>{item.label}</Link>)}</nav>
      <button className="side-theme-toggle" type="button" onClick={() => setTheme(current => current === "dark" ? "light" : "dark")} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`} title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}><span aria-hidden="true">{theme === "dark" ? "☀" : "☾"}</span><span>{theme === "dark" ? "Light" : "Dark"}</span></button>
    </aside>
    <Header />
    <Routes>
      <Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact/>}/>
      <Route path="/academics" element={<Academics/>}/><Route path="/faculty" element={<Faculty/>}/><Route path="/management" element={<Management/>}/>
      <Route path="/student" element={<Student/>}/><Route path="/achievements" element={<Achievements/>}/><Route path="/sports" element={<Sports/>}/><Route path="/events" element={<Events/>}/>
    </Routes>
    <Footer/><Chatbot/>
  </BrowserRouter>;
}
export default App;
