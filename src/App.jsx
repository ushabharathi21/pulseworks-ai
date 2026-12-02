import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import SystemBanner from "./components/SystemBanner";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";

import api from "./api/api";

function App() {
  const [tasks, setTasks] = useState([]);
  const [backendStatus, setBackendStatus] = useState("Checking...");

  // Check backend and fetch saved tasks
  useEffect(() => {
    const initializeApp = async () => {
      try {
        const healthResponse = await api.get("/health");
        setBackendStatus(healthResponse.data.message);

        const tasksResponse = await api.get("/tasks");
        setTasks(tasksResponse.data.data);
      } catch (error) {
        console.error("Backend connection error:", error);
        setBackendStatus("Backend connection failed");
      }
    };

    initializeApp();
  }, []);

  // Create task in MongoDB with optional image attachment
  async function handleTaskCreated(newTask) {
    const formData = new FormData();

    formData.append("title", newTask.title);
    formData.append("description", newTask.description);
    formData.append("priority", newTask.priority);
    formData.append("status", newTask.status);

    // Attach image if selected
    if (newTask.attachment) {
      formData.append("attachment", newTask.attachment);
    }

    const response = await api.post("/tasks", formData);

    const savedTask = response.data.data;

    setTasks((previousTasks) => [
      savedTask,
      ...previousTasks,
    ]);

    return savedTask;
  }

  return (
    <BrowserRouter>
      <SystemBanner />
      <Navbar />

      <div
        style={{
          padding: "8px 20px",
          fontSize: "13px",
          background: "#e8f5e9",
          color: "#2e7d32",
        }}
      >
        Backend Status: {backendStatus}
      </div>

      <div className="dashboard-layout">
        <Sidebar />

        <Routes>
          <Route
            path="/"
            element={
              <Dashboard
                tasks={tasks}
                onTaskCreated={handleTaskCreated}
              />
            }
          />

          <Route
            path="/tasks"
            element={
              <Tasks
                tasks={tasks}
                onTaskCreated={handleTaskCreated}
              />
            }
          />

          <Route
            path="/analytics"
            element={<Analytics tasks={tasks} />}
          />

          <Route
            path="/settings"
            element={<Settings />}
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
