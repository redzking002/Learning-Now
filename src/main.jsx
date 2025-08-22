import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter as Router } from "react-router-dom";
import { UseCartContextProvider } from "./context/UseCartContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Router>
      <UseCartContextProvider>
        <App />
      </UseCartContextProvider>
    </Router>
  </StrictMode>
);
