import React from "react";

function Footer() {
  return (
    <footer className="footer">
      <p>
        <strong>General Enquiries:</strong> 08647-247190 |{" "}
        <strong>Women Helpline:</strong> +91 95502 54554
      </p>
      <p>
        © {new Date().getFullYear()} A.M. Reddy Memorial College of Engineering
        and Technology. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;