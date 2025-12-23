import { useEffect, useState } from "react";
import { getTasks, createTask, deleteTask } from "../api/tasks.api";
import type { Task } from "../types/task";
import { useAuth } from "../context/AuthContext";
import "./Tasks.css";

export default function Tasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { logout } = useAuth();

  const loadTasks = async () => {
    try {
      setLoading(true);
      const res = await getTasks();
      setTasks(res.data.tasks);
    } catch {
      setError("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const addTask = async () => {
    if (!title.trim()) return;

    try {
      await createTask(title);
      setTitle("");
      loadTasks();
    } catch {
      setError("Failed to create task");
    }
  };

  const removeTask = async (id: string) => {
    try {
      await deleteTask(id);
      loadTasks();
    } catch {
      setError("Failed to delete task");
    }
  };

  return (
    <div className="tasks-wrapper">
      <div className="tasks-container">
        <header className="tasks-header">
          <h2>My Tasks</h2>
          <button className="logout-btn" onClick={logout}>
            Logout
          </button>
        </header>

        {error && <div className="tasks-error">{error}</div>}

        <div className="task-input">
          <input
            placeholder="Enter new task..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button onClick={addTask}>Add</button>
        </div>

        {loading ? (
          <p className="loading">Loading tasks...</p>
        ) : tasks.length === 0 ? (
          <p className="empty">No tasks yet</p>
        ) : (
          <ul className="task-list">
            {tasks.map((t) => (
              <li key={t.id} className="task-item">
                <div>
                  <span className="task-title">{t.title}</span>
                  <span className={`task-status ${t.status}`}>
                    {t.status}
                  </span>
                </div>
                <button
                  className="delete-btn"
                  onClick={() => removeTask(t.id)}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
