import React from "react";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle({ theme, toggleTheme }) {
  return (
    <button
      onClick={toggleTheme}
      className="neu-btn"
      title={`Switch to ${theme === "light" ? "Dark" : "Light"} Mode`}
      style={{
        padding: "10px 14px",
        borderRadius: "50%",
        width: "44px",
        height: "44px",
      }}
    >
      {theme === "light" ? (
        <Moon size={20} style={{ color: "#4f46e5" }} />
      ) : (
        <Sun size={20} style={{ color: "#f59e0b" }} />
      )}
    </button>
  );
}
