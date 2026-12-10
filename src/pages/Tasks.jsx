
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";

function Tasks({ tasks, onTaskCreated }) {
  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  return (
    <main className="dashboard-content">
      <h1>My Tasks</h1>
      <p>Manage and track all your tasks.</p>

      <div className="stats">
        <div className="stat-card">
          <h2>{tasks.length}</h2>
          <p>Total Tasks</p>
        </div>

        <div className="stat-card">
          <h2>{completedTasks}</h2>
          <p>Completed Tasks</p>
        </div>

        <div className="stat-card">
          <h2>{pendingTasks}</h2>
          <p>Pending Tasks</p>
        </div>
      </div>

      <TaskForm onTaskCreated={onTaskCreated} />

      <h2 className="section-title">All Tasks</h2>

      <div className="task-list">
        {tasks.length > 0 ? (
          tasks.map((task) => (
            <TaskCard
              key={task._id || task.id}
              taskId={task._id || task.id}
              title={task.title}
              description={task.description}
              status={task.status}
              priority={task.priority}
            />
          ))
        ) : (
          <p>No tasks available. Create your first task!</p>
        )}
      </div>
    </main>
  );
}

export default Tasks;