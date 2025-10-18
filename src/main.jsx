import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";  // ✅ this should exist
import App from "./App.jsx"; // make sure App.jsx exists

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
