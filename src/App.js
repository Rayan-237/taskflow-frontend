import React, { useEffect, useState } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState([]);

  useEffect(() => {
    ;loadTasks();
  }, []);
  


  function loadTasks() {
    fetch("http://localhost:8081/api/tasks")
    .then((res) => res.json())
    .then((data) => setTasks(data))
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
    })

    .then(() => {
      setTitle("");
      loadTasks(); //reload list
    });
  }


  
  return (
    <div style={{ padding: "100px" }}>
      <h1>TaskFlow Pro Max</h1>

      <input 
      type="text"
      placeholder="New task title" value={title} 
      onChange={(e) => setTitle(e.target.value)}
      />

      <button onClick={addTasks}>Add Task</button>


      <ul>
        {tasks.map((task) => (
          <li hey={task.id}>
            {task.title}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
