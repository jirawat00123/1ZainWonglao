import React from "react";
import ReactDOM from "react-dom/client";
import V4App from "./v4/V4App";
import "./v3/styles.css";
import "./v4/styles.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error('Root element "#root" was not found.');
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <V4App />
  </React.StrictMode>
);
