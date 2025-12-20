import React, { useEffect, useState } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editingTitle, setEditingTitle] = useState("");

  useEffect(() => {
    loadTasks();
  }, []);

  function loadTasks() {
    fetch("http://localhost:8081/api/tasks")
      .then((res) => res.json())
      .then((data) => setTasks(data));
  }

  function addTasks() {
    fetch("http://localhost:8081/api/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: title,
        description: "",
        completed: false,
      }),
    }).then(() => {
      setTitle("");
      loadTasks();
    });
  }

  function deleteTask(id) {
    fetch(`http://localhost:8081/api/tasks/${id}`, {
      method: "DELETE",
    }).then(() => loadTasks());
  }

  function toggleCompleted(task) {
    fetch(`http://localhost:8081/api/tasks/${task.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...task,
        completed: !task.completed,
      }),
    }).then(() => loadTasks());
  }

  function updateTask(id) {
    fetch(`http://localhost:8081/api/tasks/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: editingTitle,
        description: "",
        completed: false,
      }),
    }).then(() => {
      setEditingTaskId(null);
      setEditingTitle("");
      loadTasks();
    });
  }

  return (
    <div style={{ padding: "100px" }}>
      <h1>TaskFlow Pro Max</h1>

      <input
        type="text"
        placeholder="New task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button type="button" onClick={addTasks}>
        Add Task
      </button>

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            {editingTaskId === task.id ? (
              <>
                <input
                  type="text"
                  value={editingTitle}
                  onChange={(e) => setEditingTitle(e.target.value)}
                />
                <button type="button" onClick={() => updateTask(task.id)}>
                  Save
                </button>
                <button type="button" onClick={() => setEditingTaskId(null)}>
                  Cancel
                </button>
              </>
            ) : (
              <>
                <span
                  style={{
                    textDecoration: task.completed ? "line-through" : "none",
                    cursor: "pointer",
                  }}
                  onClick={() => toggleCompleted(task)}
                >
                  {task.title}
                </span>

                <button
                  type="button"
                  style={{ marginLeft: "10px" }}
                  onClick={() => {
                    setEditingTaskId(task.id);
                    setEditingTitle(task.title);
                  }}
                >
                  Edit
                </button>

                <button
                  type="button"
                  style={{ marginLeft: "10px" }}
                  onClick={() => deleteTask(task.id)}
                >
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
