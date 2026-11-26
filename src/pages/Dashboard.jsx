
import { useState } from "react";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";

function Dashboard() {
  const [activePage, setActivePage] = useState("dashboard");

  const [tasks, setTasks] = useState([]);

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

  const visibleTasks =
    activePage === "pending"
      ? tasks.filter((task) => task.status === "Pending")
      : tasks;

  return (
    <div>
      <Navbar />

      <div className="dashboard-layout">

        <Sidebar
          activePage={activePage}
          onNavigate={setActivePage}
        />

        <main className="dashboard-content">

          {/* Dashboard Page */}

          {activePage === "dashboard" && (
            <>
              <h1>Welcome back! 👋</h1>

              <p>Here's your workspace overview.</p>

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

              <TaskForm
                onTaskCreated={handleTaskCreated}
              />

              <h2 className="section-title">My Tasks</h2>

              <div className="task-list">
                {tasks.length > 0 ? (
                  tasks.map((task) => (
                    <TaskCard
                      key={task.id}
                      title={task.title}
                      description={task.description}
                      status={task.status}
                      priority={task.priority}
                    />
                  ))
                ) : (
                  <p>No tasks created yet.</p>
                )}
              </div>
            </>
          )}

          {/* My Tasks Page */}

          {activePage === "tasks" && (
            <>
              <h1>My Tasks</h1>

              <p>Manage and track all your tasks.</p>

              <div className="stats">

                <div className="stat-card">
                  <h2>{totalTasks}</h2>
                  <p>Total Tasks</p>
                </div>

                <div className="stat-card">
                  <h2>{completedTasks}</h2>
                  <p>Completed Tasks</p>
                </div>

              </div>

              <h2 className="section-title">All Tasks</h2>

              <div className="task-list">
                {tasks.length > 0 ? (
                  tasks.map((task) => (
                    <TaskCard
                      key={task.id}
                      title={task.title}
                      description={task.description}
                      status={task.status}
                      priority={task.priority}
                    />
                  ))
                ) : (
                  <p>No tasks available.</p>
                )}
              </div>
            </>
          )}

          {/* Pending Page */}

          {activePage === "pending" && (
            <>
              <h1>Pending Tasks</h1>

              <p>Tasks waiting for completion.</p>

              <div className="stats">

                <div className="stat-card">
                  <h2>{pendingTasks}</h2>
                  <p>Pending Tasks</p>
                </div>

              </div>

              <h2 className="section-title">
                Your Pending Tasks
              </h2>

              <div className="task-list">
                {visibleTasks.length > 0 ? (
                  visibleTasks.map((task) => (
                    <TaskCard
                      key={task.id}
                      title={task.title}
                      description={task.description}
                      status={task.status}
                      priority={task.priority}
                    />
                  ))
                ) : (
                  <p>No pending tasks.</p>
                )}
              </div>
            </>
          )}

        </main>

      </div>
    </div>
  );
}

export default Dashboard;
