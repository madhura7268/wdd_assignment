import { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  // load from local storage
  useEffect(() => {
    const saved = localStorage.getItem("tasks");
    if (saved) {
      setTasks(JSON.parse(saved));
    }
  }, []);

  // save to local storage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // add or update task
  const addTask = () => {
    if (task.trim() === "") return;

    if (editIndex !== null) {
      const updatedTasks = [...tasks];
      updatedTasks[editIndex].text = task;
      setTasks(updatedTasks);
      setEditIndex(null);
    } else {
      const newTask = {
        text: task,
        completed: false
      };
      setTasks([...tasks, newTask]);
    }

    setTask("");
  };

  // delete task
  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  // toggle complete
  const toggleTask = (index) => {
    const newTasks = [...tasks];
    newTasks[index].completed = !newTasks[index].completed;
    setTasks(newTasks);
  };

  // clear all
  const clearAll = () => {
    setTasks([]);
  };

  return (
    <div className="app">
      <div className="container">

        <h1>To-Do List</h1>

        <p>Total Tasks: {tasks.length}</p>

        <div className="input-box">
          <input
            type="text"
            placeholder="Enter task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") addTask();
            }}
          />
          <button onClick={addTask}>
            {editIndex !== null ? "Update" : "Add"}
          </button>
        </div>

        <button onClick={clearAll} style={{ marginBottom: "15px" }}>
          Clear All
        </button>

        <div className="list">
          {tasks.map((t, i) => (
            <div className="item" key={i}>

              <span
                onClick={() => toggleTask(i)}
                className={t.completed ? "done" : ""}
              >
                {t.text}
              </span>

              <div>
                <button onClick={() => {
                  setTask(t.text);
                  setEditIndex(i);
                }}>
                  Edit
                </button>

                <button onClick={() => deleteTask(i)}>
                  Delete
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default App;