import { Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";

import Home from "./pages/Home";
import Tracker from "./pages/Tracker";
import Dashboard from "./pages/Dashboard";
import About from "./pages/About";

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    document.body.className = darkMode ? "dark" : "";
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Home
            darkMode={darkMode}
            toggleDarkMode={toggleDarkMode}
          />
        }
      />

      <Route
        path="/tracker"
        element={
          <Tracker
            darkMode={darkMode}
            toggleDarkMode={toggleDarkMode}
          />
        }
      />

      <Route
        path="/dashboard"
        element={
          <Dashboard
            darkMode={darkMode}
            toggleDarkMode={toggleDarkMode}
          />
        }
      />

      <Route
        path="/about"
        element={
          <About
            darkMode={darkMode}
            toggleDarkMode={toggleDarkMode}
          />
        }
      />
    </Routes>
  );
}

export default App;