import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "./Api";

function ShowTask() {
  const { taskid } = useParams();
  const [task, setTask] = useState(null);

  useEffect(() => {
    const fetchTask = async () => {
      const res = await api.get(`/${taskid}`);
      setTask(res.data);
    };
    fetchTask();
  }, [taskid]);

  if (!task) return <h3 className="text-center mt-5">Loading...</h3>;

  return (
    <div className="container mt-5">
      <div className="card p-4 shadow-sm mx-auto" style={{ maxWidth: "600px" }}>
          <h2 className="text-center mb-3">Show Task</h2>
        <h1>{task.taskName}</h1>
        <p className="mt-3">{task.taskDescription}</p>
      </div>
    </div>
  );
}

export default ShowTask;
