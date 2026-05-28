import { useState } from "react";
import { classifyTask } from "./geminiAPI";
import { Loader2 } from "lucide-react";

export default function TaskInput({ onTaskAdded }) {
  const [taskText, setTaskText] = useState("");
  const [deadline, setDeadline] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit() {
    if (!taskText.trim()) {
      setError("Please enter a task.");
      return;
    }
    setLoading(true);
    setError("");

    try {
      const result = await classifyTask(taskText, deadline);
      const newTask = {
        id: Date.now(),
        text: taskText,
        deadline: deadline || null,
        quadrant: result.quadrant,
        label: result.label,
        urgencyScore: result.urgencyScore,
        completed: false,
        createdAt: new Date().toISOString(),
      };
      onTaskAdded(newTask);
      setTaskText("");
      setDeadline("");
    } catch (err) {
      setError("Something went wrong. Check your API key or try again.");
    }
    setLoading(false);
  }
  return (
    <div className="task-input-container">
      <h1 className="app-title">Quadrant AI</h1>
      <p className="app-subtitle">AI-powered task prioritization using the Eisenhower Matrix</p>

      <div className="input-row">
        <input
          type="text"
          placeholder="Enter a task... e.g. Submit assignment by tomorrow"
          value={taskText}
          onChange={(e) => setTaskText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          className="task-input"
          disabled={loading}
        />
        <input
          type="date"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
          className="date-input"
          disabled={loading}
        />
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="submit-btn"
        >
          {loading ? <Loader2 className="spin" size={18} /> : "Add Task"}
        </button>
      </div>

      {error && <p className="error-text">{error}</p>}
    </div>
  );
}