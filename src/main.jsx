import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";
import "./index.css";

import { AuthProvider } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";

import { PatientProvider } from "./context/PatientContext";

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <ThemeProvider>
    <AuthProvider>
      <PatientProvider>
        <App />
      </PatientProvider>
    </AuthProvider>
  </ThemeProvider>
);