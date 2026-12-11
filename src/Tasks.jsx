
import React from "react";

function Tasks({ task, onDelete, onComplete }) {
  return (
    <div className="task-item">
      <h3>
        {task.name} - {task.completed ? "Completed" : "Pending"}
      </h3>

      <button onClick={() => onDelete(task.id)}>
        Delete
      </button>

      <button
        onClick={() => onComplete(task.id)}
        disabled={task.completed}
      >
        Complete
      </button>
    </div>
  );
}

export default Tasks;
