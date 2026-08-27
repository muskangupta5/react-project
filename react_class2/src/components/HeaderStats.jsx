import React from "react";
import { Trash2 } from "lucide-react";

export default function HeaderStats({ todos, clearCompleted }) {
  const total = todos.length;
  const completed = todos.filter((t) => t.isDone).length;
  const active = total - completed;
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="neu-card" style={{ marginBottom: "20px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "16px",
        }}
      >
        <div>
          <h2 style={{ fontSize: "1.4rem", fontWeight: 700, marginBottom: "4px" }}>
            Task Analytics
          </h2>
          <p style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>
            Keep track of your daily productivity
          </p>
        </div>
        {completed > 0 && (
          <button
            onClick={clearCompleted}
            className="neu-btn neu-btn-danger"
            style={{ fontSize: "0.8rem", padding: "6px 12px" }}
            title="Clear all completed tasks"
          >
            <Trash2 size={14} /> Clear Done ({completed})
          </button>
        )}
      </div>

      {/* Progress Bar */}
      <div style={{ marginBottom: "16px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "0.85rem",
            fontWeight: 600,
            marginBottom: "6px",
          }}
        >
          <span>Completion Progress</span>
          <span style={{ color: "var(--accent-primary)" }}>{percentage}%</span>
        </div>
        <div className="neu-progress-bg">
          <div
            className="neu-progress-bar"
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
      </div>

      {/* Stat Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "12px",
        }}
      >
        <div
          className="neu-inset"
          style={{
            padding: "12px",
            textAlign: "center",
            borderRadius: "var(--border-radius-sm)",
          }}
        >
          <div style={{ fontSize: "1.3rem", fontWeight: 800 }}>{total}</div>
          <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: 600 }}>
            Total Tasks
          </div>
        </div>

        <div
          className="neu-inset"
          style={{
            padding: "12px",
            textAlign: "center",
            borderRadius: "var(--border-radius-sm)",
          }}
        >
          <div style={{ fontSize: "1.3rem", fontWeight: 800, color: "var(--accent-primary)" }}>
            {active}
          </div>
          <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: 600 }}>
            Active
          </div>
        </div>

        <div
          className="neu-inset"
          style={{
            padding: "12px",
            textAlign: "center",
            borderRadius: "var(--border-radius-sm)",
          }}
        >
          <div style={{ fontSize: "1.3rem", fontWeight: 800, color: "var(--priority-low)" }}>
            {completed}
          </div>
          <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: 600 }}>
            Completed
          </div>
        </div>
      </div>
    </div>
  );
}
