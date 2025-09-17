import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import ECommerceApp from "./ECommerceApp.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ECommerceApp />
  </StrictMode>
);
