import React from "react";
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

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/academics">Academics</Link>
        <Link to="/faculty">Faculty</Link>
        <Link to="/management">Management</Link>
        <Link to="/student">Student</Link>
        <Link to="/achievements">Achievements</Link>
        <Link to="/sports">Sports</Link>
        <Link to="/events">Events &amp; Culture</Link>
      </nav>

      <Header />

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