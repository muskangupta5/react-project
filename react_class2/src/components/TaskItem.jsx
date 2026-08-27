import React, { useState } from "react";
import {
  CheckCircle,
  Circle,
  Trash2,
  Edit2,
  Check,
  X,
  ChevronDown,
  ChevronUp,
  Plus,
  Calendar,
  Tag,
} from "lucide-react";

export default function TaskItem({
  todo,
  onToggleComplete,
  onDelete,
  onEditTask,
  onAddSubtask,
  onToggleSubtask,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.task);
  const [isExpanded, setIsExpanded] = useState(false);
  const [newSubtaskTitle, setNewSubtaskTitle] = useState("");

  const handleSaveEdit = () => {
    if (editTitle.trim() && editTitle.trim() !== todo.task) {
      onEditTask(todo.id, editTitle.trim());
    }
    setIsEditing(false);
  };

  const handleAddSubtaskSubmit = (e) => {
    e.preventDefault();
    if (!newSubtaskTitle.trim()) return;
    onAddSubtask(todo.id, newSubtaskTitle.trim());
    setNewSubtaskTitle("");
  };

  // Due date status calculator
  const getDueDateBadge = () => {
    if (!todo.dueDate) return null;
    const today = new Date().toISOString().split("T")[0];
    const isOverdue = todo.dueDate < today && !todo.isDone;
    const isToday = todo.dueDate === today;

    return (
      <span
        style={{
          fontSize: "0.72rem",
          fontWeight: 600,
          display: "inline-flex",
          alignItems: "center",
          gap: "4px",
          color: isOverdue
            ? "var(--priority-high)"
            : isToday
            ? "var(--priority-med)"
            : "var(--text-muted)",
          background: isOverdue
            ? "var(--priority-high-bg)"
            : isToday
            ? "var(--priority-med-bg)"
            : "transparent",
          padding: "2px 8px",
          borderRadius: "10px",
        }}
      >
        <Calendar size={12} />
        {isToday ? "Due Today" : isOverdue ? `Overdue (${todo.dueDate})` : todo.dueDate}
      </span>
    );
  };

  const subtaskCount = todo.subtasks ? todo.subtasks.length : 0;
  const completedSubtasks = todo.subtasks
    ? todo.subtasks.filter((st) => st.isDone).length
    : 0;

  return (
    <div
      className="neu-card-sm animate-fade-in"
      style={{
        marginBottom: "14px",
        opacity: todo.isDone ? 0.75 : 1,
        transition: "all 0.3s ease",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
        }}
      >
        {/* Toggle Complete Button */}
        <button
          onClick={() => onToggleComplete(todo.id)}
          className={`neu-btn ${todo.isDone ? "active" : ""}`}
          style={{
            padding: "8px",
            borderRadius: "50%",
            width: "36px",
            height: "36px",
            color: todo.isDone ? "var(--priority-low)" : "var(--text-muted)",
          }}
          title={todo.isDone ? "Mark Incomplete" : "Mark Complete"}
        >
          {todo.isDone ? <CheckCircle size={20} /> : <Circle size={20} />}
        </button>

        {/* Content Area */}
        <div style={{ flex: 1, minWidth: 0 }}>
          {isEditing ? (
            <div style={{ display: "flex", gap: "8px" }}>
              <input
                type="text"
                className="neu-input"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                autoFocus
              />
              <button
                onClick={handleSaveEdit}
                className="neu-btn neu-btn-primary"
                style={{ padding: "6px 12px" }}
              >
                <Check size={16} />
              </button>
              <button
                onClick={() => {
                  setEditTitle(todo.task);
                  setIsEditing(false);
                }}
                className="neu-btn"
                style={{ padding: "6px 12px" }}
              >
                <X size={16} />
              </button>
            </div>
          ) : (
            <div>
              <div
                style={{
                  fontSize: "1rem",
                  fontWeight: 600,
                  textDecoration: todo.isDone ? "line-through" : "none",
                  color: todo.isDone ? "var(--text-muted)" : "var(--text-color)",
                  wordBreak: "break-word",
                }}
              >
                {todo.task}
              </div>

              {/* Meta Badges */}
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "8px",
                  alignItems: "center",
                  marginTop: "6px",
                }}
              >
                {/* Priority Badge */}
                {todo.priority && (
                  <span
                    className={`neu-badge neu-badge-${todo.priority.toLowerCase()}`}
                  >
                    {todo.priority}
                  </span>
                )}

                {/* Category Chip */}
                {todo.category && (
                  <span className="neu-badge neu-badge-category">
                    <Tag size={10} /> {todo.category}
                  </span>
                )}

                {/* Due Date Badge */}
                {getDueDateBadge()}

                {/* Subtask count badge */}
                {subtaskCount > 0 && (
                  <span
                    style={{
                      fontSize: "0.72rem",
                      fontWeight: 600,
                      color: "var(--text-muted)",
                      background: "var(--card-bg)",
                      padding: "2px 8px",
                      borderRadius: "10px",
                    }}
                  >
                    Subtasks: {completedSubtasks}/{subtaskCount}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
          {/* Subtask toggle expand button */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className={`neu-btn ${isExpanded ? "active" : ""}`}
            style={{ padding: "6px 10px", fontSize: "0.75rem" }}
            title="Toggle Subtasks"
          >
            {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>

          {/* Edit button */}
          {!isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="neu-btn"
              style={{ padding: "6px 10px" }}
              title="Edit Task"
            >
              <Edit2 size={15} />
            </button>
          )}

          {/* Delete button */}
          <button
            onClick={() => onDelete(todo.id)}
            className="neu-btn neu-btn-danger"
            style={{ padding: "6px 10px" }}
            title="Delete Task"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>

      {/* Expandable Subtask Section */}
      {isExpanded && (
        <div
          className="neu-inset animate-fade-in"
          style={{
            marginTop: "14px",
            padding: "12px 14px",
            borderRadius: "var(--border-radius-sm)",
          }}
        >
          <div
            style={{
              fontSize: "0.8rem",
              fontWeight: 700,
              marginBottom: "8px",
              color: "var(--text-muted)",
            }}
          >
            Subtask Checklist
          </div>

          {/* Existing Subtasks */}
          {todo.subtasks && todo.subtasks.length > 0 ? (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                marginBottom: "10px",
              }}
            >
              {todo.subtasks.map((st) => (
                <div
                  key={st.id}
                  onClick={() => onToggleSubtask(todo.id, st.id)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    cursor: "pointer",
                    fontSize: "0.85rem",
                    userSelect: "none",
                  }}
                >
                  {st.isDone ? (
                    <CheckCircle size={15} style={{ color: "var(--priority-low)" }} />
                  ) : (
                    <Circle size={15} style={{ color: "var(--text-muted)" }} />
                  )}
                  <span
                    style={{
                      textDecoration: st.isDone ? "line-through" : "none",
                      color: st.isDone ? "var(--text-muted)" : "var(--text-color)",
                    }}
                  >
                    {st.title}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p
              style={{
                fontSize: "0.78rem",
                color: "var(--text-muted)",
                marginBottom: "10px",
                fontStyle: "italic",
              }}
            >
              No subtasks added yet.
            </p>
          )}

          {/* Add Subtask Form */}
          <form
            onSubmit={handleAddSubtaskSubmit}
            style={{ display: "flex", gap: "8px" }}
          >
            <input
              type="text"
              className="neu-input"
              placeholder="Add subtask..."
              value={newSubtaskTitle}
              onChange={(e) => setNewSubtaskTitle(e.target.value)}
              style={{ padding: "6px 12px", fontSize: "0.8rem" }}
            />
            <button
              type="submit"
              className="neu-btn neu-btn-primary"
              style={{ padding: "6px 10px", fontSize: "0.75rem" }}
              disabled={!newSubtaskTitle.trim()}
            >
              <Plus size={14} /> Subtask
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
