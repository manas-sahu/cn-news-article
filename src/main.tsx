import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

const parentElement = document.getElementById("root");
if (!parentElement) throw new Error("Missing app root");
ReactDOM.createRoot(parentElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
