
import { useState, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
} from "react-router-dom";

import SystemBanner from "./components/SystemBanner";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";
import LiveWorkspace from "./pages/LiveWorkspace";
import Login from "./pages/Login";
import Register from "./pages/Register";

import api from "./api/api";
import socket from "./socket";

// Protected workspace layout
function WorkspaceLayout({ user, onLogout, backendStatus }) {
  useEffect(() => {
    socket.connect();

    const handleConnect = () => {
      console.log("Connected to PulseWorks live workspace!");
    };

    const handleConnectError = (error) => {
      console.error("Socket connection failed:", error.message);
    };

    socket.on("connect", handleConnect);
    socket.on("connect_error", handleConnectError);

    return () => {
      socket.off("connect", handleConnect);
      socket.off("connect_error", handleConnectError);
      socket.disconnect();
    };
  }, []);

  return (
    <>
      <SystemBanner />

      <Navbar user={user} onLogout={onLogout} />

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
        <Outlet />
      </div>
    </>
  );
}

function App() {
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [authChecking, setAuthChecking] = useState(true);
  const [backendStatus, setBackendStatus] = useState("Checking...");

  // Fetch tasks after authentication
  const fetchTasks = async () => {
    try {
      const response = await api.get("/tasks");
      setTasks(response.data.data || []);
    } catch (error) {
      console.error("Failed to fetch tasks:", error);
    }
  };

  // Check existing login session
  useEffect(() => {
    const initializeApp = async () => {
      try {
        const healthResponse = await api.get("/health");
        setBackendStatus(healthResponse.data.message);
      } catch (error) {
        console.error("Backend health check failed:", error);
        setBackendStatus("Backend connection failed");
      }

      try {
        const response = await api.get("/auth/me");
        const loggedInUser = response.data.data.user;

        setUser(loggedInUser);

        const tasksResponse = await api.get("/tasks");
        setTasks(tasksResponse.data.data || []);
      } catch (error) {
        setUser(null);
        setTasks([]);

        if (error.response?.status !== 401) {
          console.error("Authentication check failed:", error);
        }
      } finally {
        setAuthChecking(false);
      }
    };

    initializeApp();
  }, []);

  // Handle successful login or registration
  const handleLogin = async (loggedInUser) => {
    setUser(loggedInUser);
    await fetchTasks();
  };

  // Logout
  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      socket.disconnect();
      setUser(null);
      setTasks([]);
    }
  };

  // Create task in MongoDB with optional image attachment
  const handleTaskCreated = async (newTask) => {
    const formData = new FormData();

    formData.append("title", newTask.title);
    formData.append("description", newTask.description);
    formData.append("priority", newTask.priority);
    formData.append("status", newTask.status);

    if (newTask.attachment) {
      formData.append("attachment", newTask.attachment);
    }

    const response = await api.post("/tasks", formData, {
      headers: {
        "Content-Type": undefined,
      },
    });

    const savedTask = response.data.data;

    setTasks((previousTasks) => [
      savedTask,
      ...previousTasks,
    ]);

    return savedTask;
  };

  if (authChecking) {
    return (
      <div style={{ padding: "50px", textAlign: "center" }}>
        Checking authentication...
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        {/* Login page */}
        <Route
          path="/login"
          element={
            user ? (
              <Navigate to="/" replace />
            ) : (
              <Login onLogin={handleLogin} />
            )
          }
        />

        {/* Register page */}
        <Route
          path="/register"
          element={
            user ? (
              <Navigate to="/" replace />
            ) : (
              <Register onLogin={handleLogin} />
            )
          }
        />

        {/* Protected workspace */}
        <Route
          element={
            user ? (
              <WorkspaceLayout
                user={user}
                onLogout={handleLogout}
                backendStatus={backendStatus}
              />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        >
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
            path="/activity"
            element={<LiveWorkspace />}
          />

          <Route
            path="/analytics"
            element={<Analytics tasks={tasks} />}
          />

          <Route
            path="/settings"
            element={<Settings />}
          />
        </Route>

        {/* Unknown routes */}
        <Route
          path="*"
          element={
            <Navigate
              to={user ? "/" : "/login"}
              replace
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
