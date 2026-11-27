import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import SystemBanner from "./components/SystemBanner";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";

function App() {
  const [tasks, setTasks] = useState([]);

  function handleTaskCreated(newTask) {
    setTasks((previousTasks) => [...previousTasks, newTask]);
  }

  return (
    <BrowserRouter>
      <SystemBanner />
      <Navbar />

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
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;