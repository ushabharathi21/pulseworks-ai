
import { useState } from "react";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";

function Dashboard() {

  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Complete React Internship",
      description: "Learn React fundamentals",
      status: "In Progress",
      priority: "High",
    },
    {
      id: 2,
      title: "Build Dashboard UI",
      description: "Create the PulseWorks dashboard",
      status: "Completed",
      priority: "Medium",
    },
    {
      id: 3,
      title: "Learn Zod Validation",
      description: "Implement form validation",
      status: "Pending",
      priority: "High",
    },
  ]);

  function handleTaskCreated(newTask) {
    setTasks((previousTasks) => [
      ...previousTasks,
      newTask,
    ]);
  }

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  return (
    <div>
      <Navbar />

      <div className="dashboard-layout">

        <Sidebar />

        <main className="dashboard-content">

          <h1>Welcome back! 👋</h1>

          <p>Here's your workspace overview.</p>

          {/* Dashboard Statistics */}

          <div className="stats">

            <div className="stat-card">
              <h2>{totalTasks}</h2>
              <p>Total Tasks</p>
            </div>

            <div className="stat-card">
              <h2>{completedTasks}</h2>
              <p>Completed</p>
            </div>

            <div className="stat-card">
              <h2>{inProgressTasks}</h2>
              <p>In Progress</p>
            </div>

            <div className="stat-card">
              <h2>{pendingTasks}</h2>
              <p>Pending</p>
            </div>

          </div>

          {/* Task Creation Form */}

          <TaskForm onTaskCreated={handleTaskCreated} />

          {/* Task List */}

          <h2 className="section-title">My Tasks</h2>

          <div className="task-list">

            {tasks.map((task) => (
              <TaskCard
                key={task.id}
                title={task.title}
                description={task.description}
                status={task.status}
                priority={task.priority}
              />
            ))}

          </div>

        </main>

      </div>
    </div>
  );
}

export default Dashboard;