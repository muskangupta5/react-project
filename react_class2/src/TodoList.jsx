import React, { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import HeaderStats from "./components/HeaderStats";
import TaskInput from "./components/TaskInput";
import TaskFilter from "./components/TaskFilter";
import TaskItem from "./components/TaskItem";
import ThemeToggle from "./components/ThemeToggle";
import { CheckSquare, Sparkles } from "lucide-react";

const INITIAL_TODOS = [
  {
    id: uuidv4(),
    task: "Design Neumorphic UI Dashboard",
    isDone: true,
    priority: "High",
    category: "Work",
    dueDate: new Date().toISOString().split("T")[0],
    subtasks: [
      { id: uuidv4(), title: "Configure soft dual shadows", isDone: true },
      { id: uuidv4(), title: "Build responsive CSS layout", isDone: true },
    ],
  },
  {
    id: uuidv4(),
    task: "Complete React components refactoring",
    isDone: false,
    priority: "Medium",
    category: "Study",
    dueDate: "",
    subtasks: [
      { id: uuidv4(), title: "Integrate Lucide Icons", isDone: true },
      { id: uuidv4(), title: "Add LocalStorage sync", isDone: false },
    ],
  },
  {
    id: uuidv4(),
    task: "Buy organic groceries",
    isDone: false,
    priority: "Low",
    category: "Shopping",
    dueDate: "",
    subtasks: [],
  },
];

export default function TodoList() {
  // Theme state
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("neu_theme") || "light";
  });

  // Todos state
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("neu_todos");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse saved todos", e);
      }
    }
    return INITIAL_TODOS;
  });

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  // Synchronize Theme to DOM & localStorage
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("neu_theme", theme);
  }, [theme]);

  // Synchronize Todos to localStorage
  useEffect(() => {
    localStorage.setItem("neu_todos", JSON.stringify(todos));
  }, [todos]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  // Add new task
  const addNewTask = ({ task, priority, category, dueDate }) => {
    const newTodo = {
      id: uuidv4(),
      task,
      isDone: false,
      priority,
      category,
      dueDate,
      subtasks: [],
    };
    setTodos((prev) => [newTodo, ...prev]);
  };

  // Delete task
  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  // Toggle complete
  const toggleComplete = (id) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, isDone: !t.isDone } : t))
    );
  };

  // Edit task title
  const editTask = (id, newTitle) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, task: newTitle } : t))
    );
  };

  // Add subtask
  const addSubtask = (todoId, subtaskTitle) => {
    setTodos((prev) =>
      prev.map((t) => {
        if (t.id === todoId) {
          const newSubtasks = [
            ...(t.subtasks || []),
            { id: uuidv4(), title: subtaskTitle, isDone: false },
          ];
          return { ...t, subtasks: newSubtasks };
        }
        return t;
      })
    );
  };

  // Toggle subtask complete
  const toggleSubtask = (todoId, subtaskId) => {
    setTodos((prev) =>
      prev.map((t) => {
        if (t.id === todoId && t.subtasks) {
          const updatedSubtasks = t.subtasks.map((st) =>
            st.id === subtaskId ? { ...st, isDone: !st.isDone } : st
          );
          return { ...t, subtasks: updatedSubtasks };
        }
        return t;
      })
    );
  };

  // Clear completed
  const clearCompleted = () => {
    setTodos((prev) => prev.filter((t) => !t.isDone));
  };

  // Filtered Todos Calculation
  const filteredTodos = todos.filter((todo) => {
    // Search query
    const matchesSearch = todo.task
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    // Status filter
    const matchesStatus =
      statusFilter === "All"
        ? true
        : statusFilter === "Active"
        ? !todo.isDone
        : todo.isDone;

    // Category filter
    const matchesCategory =
      categoryFilter === "All" ? true : todo.category === categoryFilter;

    // Priority filter
    const matchesPriority =
      priorityFilter === "All" ? true : todo.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesCategory && matchesPriority;
  });

  return (
    <div>
      {/* Header Bar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "24px",
          padding: "0 4px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div
            className="neu-btn"
            style={{
              padding: "10px",
              borderRadius: "50%",
              color: "var(--accent-primary)",
              pointerEvents: "none",
            }}
          >
            <CheckSquare size={26} />
          </div>
          <div>
            <h1
              style={{
                fontSize: "1.8rem",
                fontWeight: 800,
                letterSpacing: "-0.5px",
                margin: 0,
                color: "var(--text-color)",
              }}
            >
              TaskFlow <Sparkles size={18} style={{ color: "var(--priority-med)" }} />
            </h1>
            <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", margin: 0 }}>
              Neumorphic Soft UI Todo App
            </p>
          </div>
        </div>

        {/* Theme Toggle Button */}
        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      </div>

      {/* Analytics Dashboard Header */}
      <HeaderStats todos={todos} clearCompleted={clearCompleted} />

      {/* Add Task Input Card */}
      <TaskInput onAddTask={addNewTask} />

      {/* Search & Filter Controls */}
      <TaskFilter
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        categoryFilter={categoryFilter}
        setCategoryFilter={setCategoryFilter}
        priorityFilter={priorityFilter}
        setPriorityFilter={setPriorityFilter}
      />

      {/* Task List Section */}
      <div style={{ marginTop: "16px" }}>
        {filteredTodos.length > 0 ? (
          filteredTodos.map((todo) => (
            <TaskItem
              key={todo.id}
              todo={todo}
              onToggleComplete={toggleComplete}
              onDelete={deleteTodo}
              onEditTask={editTask}
              onAddSubtask={addSubtask}
              onToggleSubtask={toggleSubtask}
            />
          ))
        ) : (
          <div
            className="neu-card"
            style={{
              textAlign: "center",
              padding: "40px 20px",
              color: "var(--text-muted)",
            }}
          >
            <p style={{ fontSize: "1.1rem", fontWeight: 600, marginBottom: "6px" }}>
              No tasks found
            </p>
            <p style={{ fontSize: "0.85rem" }}>
              {todos.length === 0
                ? "Your todo list is clear! Add a task above to get started."
                : "No tasks match your current search or filter criteria."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}