import React, { useState } from "react";
import { Plus, Tag, Flag, Calendar } from "lucide-react";

const CATEGORIES = ["General", "Work", "Personal", "Shopping", "Fitness", "Study"];

export default function TaskInput({ onAddTask }) {
  const [taskTitle, setTaskTitle] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [category, setCategory] = useState("General");
  const [dueDate, setDueDate] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;

    onAddTask({
      task: taskTitle.trim(),
      priority,
      category,
      dueDate,
    });

    setTaskTitle("");
    setDueDate("");
    setIsExpanded(false);
  };

  return (
    <div className="neu-card" style={{ marginBottom: "24px" }}>
      <form onSubmit={handleSubmit}>
        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          <input
            type="text"
            className="neu-input"
            placeholder="Add a new task..."
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
            onFocus={() => setIsExpanded(true)}
          />
          <button
            type="submit"
            className="neu-btn neu-btn-primary"
            disabled={!taskTitle.trim()}
            style={{ opacity: taskTitle.trim() ? 1 : 0.6, whiteSpace: "nowrap" }}
          >
            <Plus size={18} /> Add
          </button>
        </div>

        {/* Options Toolbar when typing or expanded */}
        {isExpanded && (
          <div
            className="animate-fade-in"
            style={{
              marginTop: "16px",
              paddingTop: "14px",
              borderTop: "1px dashed var(--text-muted)",
              display: "flex",
              flexWrap: "wrap",
              gap: "14px",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            {/* Priority Selector */}
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <Flag size={14} style={{ color: "var(--text-muted)" }} />
              <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--text-muted)" }}>
                Priority:
              </span>
              {["Low", "Medium", "High"].map((p) => (
                <button
                  type="button"
                  key={p}
                  onClick={() => setPriority(p)}
                  className={`neu-btn ${priority === p ? "active" : ""}`}
                  style={{
                    padding: "4px 10px",
                    fontSize: "0.75rem",
                    color:
                      p === "High"
                        ? "var(--priority-high)"
                        : p === "Medium"
                        ? "var(--priority-med)"
                        : "var(--priority-low)",
                  }}
                >
                  {p}
                </button>
              ))}
            </div>

            {/* Category Selector */}
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <Tag size={14} style={{ color: "var(--text-muted)" }} />
              <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--text-muted)" }}>
                Category:
              </span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="neu-inset"
                style={{
                  border: "none",
                  outline: "none",
                  padding: "4px 10px",
                  borderRadius: "var(--border-radius-xs)",
                  color: "var(--text-color)",
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Due Date */}
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <Calendar size={14} style={{ color: "var(--text-muted)" }} />
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="neu-inset"
                style={{
                  border: "none",
                  outline: "none",
                  padding: "4px 8px",
                  borderRadius: "var(--border-radius-xs)",
                  color: "var(--text-color)",
                  fontSize: "0.8rem",
                }}
              />
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
