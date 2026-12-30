import React from "react";

function Header() {
  return (
    <header className="header">
      <div>
        <h1 className="college-title">
          A.M.Reddy Memorial College of Engineering and Technology
        </h1>
        <p className="subtitle">Inspiring Excellence</p>
      </div>
      <img src="/images/logo.jpg" alt="College Logo" className="logo-img" />
    </header>
  );
}

export default Header;