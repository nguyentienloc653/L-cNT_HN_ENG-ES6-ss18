import { useEffect, useReducer, useState } from "react";
import "./Ex07.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

interface Task {
  id: number;
  name: string;
}

type Action =
  | { type: "ADD"; payload: string }
  | { type: "DELETE"; payload: number }
  | { type: "SET"; payload: Task[] };

function reducer(state: Task[], action: Action): Task[] {
  switch (action.type) {
    case "ADD": {
      if (!action.payload.trim()) return state;
      const newTask: Task = { id: Date.now(), name: action.payload };
      const updatedAdd = [...state, newTask];
      localStorage.setItem("tasks", JSON.stringify(updatedAdd));
      return updatedAdd;
    }

    case "DELETE": {
      const updatedDelete = state.filter((task) => task.id !== action.payload);
      localStorage.setItem("tasks", JSON.stringify(updatedDelete));
      return updatedDelete;
    }

    case "SET": {
      return action.payload;
    }

    default:
      return state;
  }
}

export default function Ex07() {
  const [tasks, dispatch] = useReducer(reducer, []);
  const [input, setInput] = useState("");
  const [taskToDelete, setTaskToDelete] = useState<number | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("tasks");
    if (stored) {
      dispatch({ type: "SET", payload: JSON.parse(stored) });
    }
  }, []);

  const handleAdd = () => {
    dispatch({ type: "ADD", payload: input });
    setInput("");
  };

  const handleDelete = () => {
    if (taskToDelete !== null) {
      dispatch({ type: "DELETE", payload: taskToDelete });
      setTaskToDelete(null);
    }
  };

  return (
    <div className="todo-container">
      <input
        type="text"
        placeholder="Nhập tên công việc"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="todo-input"
      />
      <ul className="todo-list">
        {tasks.map((task) => (
          <li key={task.id} className="todo-item">
            <span>{task.name}</span>
            <button
              onClick={() => setTaskToDelete(task.id)}
              className="delete-btn btn btn-danger btn-sm"
              data-bs-toggle="modal"
              data-bs-target="#deleteModal"
            >
              Xóa
            </button>
          </li>
        ))}
      </ul>
      <button
        onClick={handleAdd}
        className="add-btn btn btn-success w-100 mt-2"
      >
        Thêm công việc
      </button>

      <div
        className="modal fade"
        id="deleteModal"
        tabIndex={-1}
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Xác nhận xóa</h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Đóng"
              ></button>
            </div>
            <div className="modal-body">
              Bạn có chắc chắn muốn xóa công việc này không?
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Hủy
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={handleDelete}
                data-bs-dismiss="modal"
              >
                Xóa
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
