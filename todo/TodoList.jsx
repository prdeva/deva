import React, { useState } from "react";


function TodoList() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!task.trim()) return;

    if (editIndex !== null) {
      // Update existing task
      const updatedTasks = [...tasks];
      updatedTasks[editIndex] = task;
      setTasks(updatedTasks);
      setEditIndex(null);
    } else {
      // Add new task
      setTasks([...tasks, task]);
    }
    setTask(""); // Clear input
  };

  // Handle delete
  const handleDelete = (index) => {
    const filteredTasks = tasks.filter((_, i) => i !== index);
    setTasks(filteredTasks);
  };

  // Handle edit
  const handleEdit = (index) => {
    setTask(tasks[index]);
    setEditIndex(index);
  };

  return (
    <div className="todo-container">
      <h2>React To-Do List (CRUD)</h2>

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button type="submit">{editIndex !== null ? "Update" : "Add"}</button>
      </form>

      {/* Tasks List */}
      <ul>
        {tasks.length === 0 ? (
          <p className="empty">No tasks yet...</p>
        ) : (
          tasks.map((t, index) => (
            <li key={index}>
              <span>{t}</span>
              <div className="btn-group">
                <button className="edit" onClick={() => handleEdit(index)}>Edit</button>
                <button className="delete" onClick={() => handleDelete(index)}>Delete</button>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default TodoList;
