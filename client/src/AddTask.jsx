import React, { useState } from "react";
import api from './Api.jsx'
import { useNavigate } from "react-router-dom";

function AddTask() {
  const navigate = useNavigate();
  const [task, setTask] = useState({ taskName: "", taskDescription: "" });

  const handleInput = (e) => {
    const { name, value } = e.target;
    setTask((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post("/", task);
    navigate("/");
  };

  return (
    <div className="container mt-5">
      <div className="card p-4 shadow-sm mx-auto" style={{ maxWidth: "500px" }}>
        <h2 className="text-center mb-3">Add New Task</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              type="text"
              name="taskName"
              className="form-control"
              placeholder="Task Name"
              onChange={handleInput}
              required
            />
          </div>
          <div className="mb-3">
            <textarea
              name="taskDescription"
              className="form-control"
              placeholder="Task Description"
              onChange={handleInput}
              required
            />
          </div>
          <button className="btn btn-success w-100">Add Task</button>
        </form>
      </div>
    </div>
  );
}

export default AddTask;
