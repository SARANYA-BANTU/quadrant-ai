import { Trash2, CheckCircle, Circle } from "lucide-react";

export default function TaskCard({ task, onComplete, onDelete }) {
  return (
    <div className={`task-card ${task.completed ? "completed" : ""}`}>
      
      <div className="card-top">
        <p className="task-text">{task.text}</p>
        <div className="card-actions">
          <button onClick={() => onComplete(task.id)} className="icon-btn">
            {task.completed ? <CheckCircle size={18} /> : <Circle size={18} />}
          </button>
          <button onClick={() => onDelete(task.id)} className="icon-btn delete">
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      <div className="card-bottom">
        {task.deadline && (
          <span className="deadline">📅 {task.deadline}</span>
        )}
        <span className="urgency">🔥 Urgency: {task.urgencyScore}/10</span>
      </div>

    </div>
  );
}