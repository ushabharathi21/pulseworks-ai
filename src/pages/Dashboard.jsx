
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";
import QuoteWidget from "../components/QuoteWidget";
import ActivityFeed from "../components/ActivityFeed";

function Dashboard({ tasks, onTaskCreated }) {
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
    <main className="dashboard-content">
      <h1>Welcome back! 👋</h1>

      <p>Here's your workspace overview.</p>

      {/* External API Quote */}
      <QuoteWidget />

      {/* Task Statistics */}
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

      {/* Create New Task */}
      <TaskForm onTaskCreated={onTaskCreated} />

      {/* Display Tasks */}
      <h2 className="section-title">My Tasks</h2>

      <div className="task-list">
        {tasks.length > 0 ? (
          tasks.map((task) => (
            <TaskCard
              key={task._id}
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

      {/* Live Workspace Activity Feed */}
      <ActivityFeed />
    </main>
  );
}

export default Dashboard;