import TaskCard from "./TaskCard";

const QUADRANTS = [
  {
    id: "Q1",
    label: "Important & Must Do",
    emoji: "🔴",
    className: "q1",
  },
  {
    id: "Q2",
    label: "Important but Can Wait",
    emoji: "🟡",
    className: "q2",
  },
  {
    id: "Q3",
    label: "Not Important but Must Do",
    emoji: "🔵",
    className: "q3",
  },
  {
    id: "Q4",
    label: "Not Important & Optional",
    emoji: "⚪",
    className: "q4",
  },
];

export default function QuadrantBoard({ tasks, onComplete, onDelete }) {
  return (
    <div className="quadrant-board">
      {QUADRANTS.map((q) => {
        const quadrantTasks = tasks
          .filter((t) => t.quadrant === q.id)
          .sort((a, b) => b.urgencyScore - a.urgencyScore);

        return (
          <div key={q.id} className={`quadrant ${q.className}`}>
            <div className="quadrant-header">
              <span>{q.emoji}</span>
              <h2>{q.label}</h2>
              <span className="task-count">{quadrantTasks.length}</span>
            </div>

            <div className="quadrant-tasks">
              {quadrantTasks.length === 0 ? (
                <p className="empty-text">No tasks here</p>
              ) : (
                quadrantTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onComplete={onComplete}
                    onDelete={onDelete}
                  />
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}