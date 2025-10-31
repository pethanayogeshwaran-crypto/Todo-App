import React, { useEffect, useState } from "react";
import Task from "./Task";
import api from '../Api.jsx'
import { Link } from "react-router-dom";

function Tasks() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const fetchTasks = async () => {
      const res = await api.get("/");
      setTasks(res.data);
    };
    fetchTasks();
  }, []);

  const handleDelete = async (taskid) => {
    await api.delete(`/${taskid}`);
    setTasks((prev) => prev.filter((t) => t._id !== taskid));
  };

  return (
    <div className="tasks-page container py-4 d-flex flex-column align-items-center">
      <h1 className="text-center mb-4">My Todo App</h1>

      <div className="tasks-container w-100 d-flex flex-column align-items-center">
        <div className="w-100 d-flex justify-content-end mb-3">
          <Link className="btn btn-success" to="/addtask">
            Add Task
          </Link>
        </div>

        {tasks.length > 0 ? (
          <div className="d-flex flex-column gap-3 w-100 align-items-center">
            {tasks.map((task) => (
              <Task
                key={task._id}
                taskid={task._id}
                taskName={task.taskName}
                handleDelete={handleDelete}
              />
            ))}
          </div>
        ) : (
          <h5 className="text-center text-muted">No Tasks Yet</h5>
        )}
      </div>
    </div>
  );
}

export default Tasks;
