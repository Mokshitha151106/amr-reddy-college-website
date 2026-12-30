import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

// Hide Vite dev badge (appears only in dev mode)
if (import.meta.env.DEV) {
  const style = document.createElement("style");
  style.innerHTML = `
    vite-error-overlay,
    .vite-dev-badge,
    #vite-dev-badge {
      display: none !important;
    }
  `;
  document.head.appendChild(style);
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);