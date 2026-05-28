import { useState, useEffect } from "react";
import TaskInput from "./TaskInput";
import QuadrantBoard from "./QuadrantBoard";
import "./App.css";

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("quadrant-ai-tasks");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("quadrant-ai-tasks", JSON.stringify(tasks));
  }, [tasks]);

  function handleTaskAdded(newTask) {
    setTasks((prev) => [...prev, newTask]);
  }

  function handleComplete(id) {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  }

  function handleDelete(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <div className="app">
      <TaskInput onTaskAdded={handleTaskAdded} />
      <QuadrantBoard
        tasks={tasks}
        onComplete={handleComplete}
        onDelete={handleDelete}
      />
    </div>
  );
}