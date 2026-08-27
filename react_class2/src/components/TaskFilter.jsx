import React from "react";
import { Search, Filter } from "lucide-react";

export default function TaskFilter({
  searchQuery,
  setSearchQuery,
  statusFilter,
  setStatusFilter,
  categoryFilter,
  setCategoryFilter,
  priorityFilter,
  setPriorityFilter,
}) {
  return (
    <div
      className="neu-card-sm"
      style={{
        marginBottom: "20px",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
      }}
    >
      {/* Search Input */}
      <div style={{ position: "relative", width: "100%" }}>
        <Search
          size={16}
          style={{
            position: "absolute",
            left: "14px",
            top: "50%",
            transform: "translateY(-50%)",
            color: "var(--text-muted)",
          }}
        />
        <input
          type="text"
          className="neu-input"
          placeholder="Search tasks..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ paddingLeft: "40px" }}
        />
      </div>

      {/* Filter Toolbar */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "10px",
        }}
      >
        {/* Status Tabs */}
        <div style={{ display: "flex", gap: "6px" }}>
          {["All", "Active", "Completed"].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`neu-btn ${statusFilter === status ? "active" : ""}`}
              style={{ padding: "6px 14px", fontSize: "0.8rem" }}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Category & Priority Filters */}
        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
          <Filter size={14} style={{ color: "var(--text-muted)" }} />
          
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="neu-inset"
            style={{
              border: "none",
              outline: "none",
              padding: "6px 10px",
              borderRadius: "var(--border-radius-xs)",
              color: "var(--text-color)",
              fontSize: "0.78rem",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            <option value="All">All Categories</option>
            <option value="General">General</option>
            <option value="Work">Work</option>
            <option value="Personal">Personal</option>
            <option value="Shopping">Shopping</option>
            <option value="Fitness">Fitness</option>
            <option value="Study">Study</option>
          </select>

          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="neu-inset"
            style={{
              border: "none",
              outline: "none",
              padding: "6px 10px",
              borderRadius: "var(--border-radius-xs)",
              color: "var(--text-color)",
              fontSize: "0.78rem",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            <option value="All">All Priorities</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>
      </div>
    </div>
  );
}
