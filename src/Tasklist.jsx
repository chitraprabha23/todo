
import React, { useState } from "react";
import Tasks from "./Tasks";

function Tasklist() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() === "") {
      alert("Please enter a task");
      return;
    }

    const newTask = {
      id: Date.now(),
      name: task,
      completed: false
    };

    setTasks([...tasks, newTask]);
    setTask("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((item) => item.id !== id));
  };

  const completeTask = (id) => {
    setTasks(
      tasks.map((item) =>
        item.id === id
          ? { ...item, completed: true }
          : item
      )
    );
  };

  return (
    <div>
      <h1>TO-DO LIST</h1>

      <div className="input-box">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={addTask}>Click</button>
      </div>

      <h1>TASK LIST</h1>

      {tasks.map((item) => (
        <Tasks
          key={item.id}
          task={item}
          onDelete={deleteTask}
          onComplete={completeTask}
        />
      ))}
    </div>
  );
}

export default Tasklist;
