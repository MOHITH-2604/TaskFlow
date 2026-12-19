import { useEffect, useState } from "react";
import axios from "axios";
import {
  Plus, Search, CheckCircle2, Clock,
  ListTodo, Trash2, Edit3, X
} from "lucide-react";
import "./App.css";

const API = "http://localhost:5000/api/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "Medium",
    status: "Pending",
    dueDate: ""
  });

  const fetchTasks = async () => {
    try {
      const response = await axios.get(API);
      setTasks(response.data);
    } catch (error) {
      console.error("Unable to fetch tasks:", error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await axios.put(`${API}/${editingId}`, form);
      } else {
        await axios.post(API, form);
      }

      setForm({
        title: "",
        description: "",
        priority: "Medium",
        status: "Pending",
        dueDate: ""
      });

      setEditingId(null);
      setShowForm(false);
      fetchTasks();
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  const deleteTask = async (id) => {
    if (!window.confirm("Delete this task?")) return;

    try {
      await axios.delete(`${API}/${id}`);
      fetchTasks();
    } catch {
      alert("Unable to delete task");
    }
  };

  const editTask = (task) => {
    setForm({
      title: task.title,
      description: task.description || "",
      priority: task.priority,
      status: task.status,
      dueDate: task.dueDate
        ? task.dueDate.substring(0, 10)
        : ""
    });

    setEditingId(task._id);
    setShowForm(true);
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || task.status === filter;

    return matchesSearch && matchesFilter;
  });

  const completed = tasks.filter(
    task => task.status === "Completed"
  ).length;

  const pending = tasks.filter(
    task => task.status === "Pending"
  ).length;

  const inProgress = tasks.filter(
    task => task.status === "In Progress"
  ).length;

  return (
    <div className="app">

      <aside className="sidebar">
        <h2 className="logo">TaskFlow<span>.</span></h2>

        <p className="menu-label">WORKSPACE</p>

        <div className="nav-item active">
          <ListTodo size={19} /> My Tasks
        </div>

        <div className="sidebar-bottom">
          <p>Stay focused. Get things done.</p>
          <span>TaskFlow © 2026</span>
        </div>
      </aside>

      <main className="main">

        <header className="header">
          <div>
            <p className="welcome">YOUR WORKSPACE</p>
            <h1>My Tasks</h1>
            <p className="subtitle">
              Organise your work and make every day productive.
            </p>
          </div>

          <button
            className="add-button"
            onClick={() => {
              setEditingId(null);
              setForm({
                title: "",
                description: "",
                priority: "Medium",
                status: "Pending",
                dueDate: ""
              });
              setShowForm(true);
            }}
          >
            <Plus size={19} /> Add New Task
          </button>
        </header>

        <section className="stats">

          <div className="stat-card">
            <div className="stat-icon purple">
              <ListTodo />
            </div>
            <p>Total Tasks</p>
            <h2>{tasks.length}</h2>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">
              <Clock />
            </div>
            <p>Pending</p>
            <h2>{pending}</h2>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue">
              <Clock />
            </div>
            <p>In Progress</p>
            <h2>{inProgress}</h2>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">
              <CheckCircle2 />
            </div>
            <p>Completed</p>
            <h2>{completed}</h2>
          </div>

        </section>

        <section className="tasks-section">

          <div className="task-heading">
            <div>
              <h2>Task Overview</h2>
              <p>Manage and track your activities.</p>
            </div>
          </div>

          <div className="toolbar">

            <div className="search-box">
              <Search size={18} />
              <input
                placeholder="Search tasks..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>

            <select
              value={filter}
              onChange={e => setFilter(e.target.value)}
            >
              <option>All</option>
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>

          </div>

          <div className="task-list">

            {filteredTasks.length === 0 ? (
              <div className="empty-state">
                <ListTodo size={42} />
                <h3>No tasks found</h3>
                <p>Create a task to get started.</p>
              </div>
            ) : (
              filteredTasks.map(task => (
                <div className="task-card" key={task._id}>

                  <div className="task-info">
                    <h3>{task.title}</h3>

                    <p>{task.description}</p>

                    <div className="task-tags">
                      <span className={`priority ${task.priority.toLowerCase()}`}>
                        {task.priority} Priority
                      </span>

                      <span className="status">
                        {task.status}
                      </span>
                    </div>

                    {task.dueDate && (
                      <small>
                        Due: {new Date(task.dueDate).toLocaleDateString()}
                      </small>
                    )}
                  </div>

                  <div className="task-actions">
                    <button onClick={() => editTask(task)}>
                      <Edit3 size={17} />
                    </button>

                    <button onClick={() => deleteTask(task._id)}>
                      <Trash2 size={17} />
                    </button>
                  </div>

                </div>
              ))
            )}

          </div>

        </section>

      </main>

      {showForm && (
        <div className="modal-overlay">
          <form className="modal" onSubmit={handleSubmit}>

            <div className="modal-header">
              <h2>{editingId ? "Edit Task" : "Create New Task"}</h2>

              <button
                type="button"
                onClick={() => setShowForm(false)}
              >
                <X />
              </button>
            </div>

            <label>Task Title *</label>
            <input
              required
              maxLength="100"
              value={form.title}
              onChange={e => setForm({
                ...form,
                title: e.target.value
              })}
              placeholder="Enter task title"
            />

            <label>Description</label>
            <textarea
              maxLength="500"
              value={form.description}
              onChange={e => setForm({
                ...form,
                description: e.target.value
              })}
              placeholder="Describe your task"
            />

            <label>Priority</label>
            <select
              value={form.priority}
              onChange={e => setForm({
                ...form,
                priority: e.target.value
              })}
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>

            <label>Status</label>
            <select
              value={form.status}
              onChange={e => setForm({
                ...form,
                status: e.target.value
              })}
            >
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>

            <label>Due Date</label>
            <input
              type="date"
              value={form.dueDate}
              onChange={e => setForm({
                ...form,
                dueDate: e.target.value
              })}
            />

            <button className="save-button" type="submit">
              {editingId ? "Update Task" : "Create Task"}
            </button>

          </form>
        </div>
      )}

    </div>
  );
}

export default App;