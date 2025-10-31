import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "./Api";

function UpdateTask() {
  const { taskid } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState({ taskName: "", taskDescription: "" });

  useEffect(() => {
    const fetchTask = async () => {
      const res = await api.get(`/${taskid}`);
      setTask(res.data);
    };
    fetchTask();
  }, [taskid]);

  const handleInput = (e) => {
    const { name, value } = e.target;
    setTask((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.put(`/${taskid}`, task);
    navigate("/");
  };

  return (
    <div className="container mt-5">
      <div className="card p-4 shadow-sm mx-auto" style={{ maxWidth: "500px" }}>
        <h2 className="text-center mb-3">Update Task</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              type="text"
              name="taskName"
              value={task.taskName}
              onChange={handleInput}
              className="form-control"
              placeholder="Task Name"
            />
          </div>
          <div className="mb-3">
            <textarea
              name="taskDescription"
              value={task.taskDescription}
              onChange={handleInput}
              className="form-control"
              placeholder="Task Description"
            />
          </div>
          <button type="submit" className="btn btn-primary w-100">
            Update Task
          </button>
        </form>
      </div>
    </div>
  );
}

export default UpdateTask;
