import React from "react";
import { Link } from "react-router-dom";

function Task({ taskid, taskName, handleDelete }) {
  return (
    <div className="card task-card d-flex flex-column p-3 shadow-sm">
      <div className="task-header d-flex justify-content-between align-items-center">
        <Link
          to={`/updatetask/${taskid}`}
          className="btn btn-primary btn-sm"
        >
          Update
        </Link>

        <Link to={`/ShowTask/${taskid}`} className="task-title">{taskName}</Link>

        <button
          className="btn btn-danger btn-sm"
          onClick={() => handleDelete(taskid)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default Task;
