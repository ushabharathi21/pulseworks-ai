
function Analytics({ tasks }) {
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

  const completionRate =
    totalTasks === 0
      ? 0
      : Math.round((completedTasks / totalTasks) * 100);

  return (
    <main className="dashboard-content">
      <h1>Analytics</h1>
      <p>Track your workspace performance.</p>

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

      <h2 className="section-title">Task Completion</h2>

      <div className="stat-card">
        <h2>{completionRate}%</h2>
        <p>Overall completion rate</p>

        <div
          style={{
            background: "#e5e7eb",
            height: "12px",
            borderRadius: "10px",
            overflow: "hidden",
            marginTop: "15px"
          }}
        >
          <div
            style={{
              width: `${completionRate}%`,
              background: "#4f46e5",
              height: "100%",
              transition: "width 0.3s"
            }}
          />
        </div>
      </div>
    </main>
  );
}

export default Analytics;
