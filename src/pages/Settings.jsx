import { useState } from "react";

function Settings() {
  const [workspaceName, setWorkspaceName] = useState("PulseWorks AI");
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  function handleSave() {
    alert("Settings saved successfully!");
  }

  return (
    <main className="dashboard-content">
      <h1>Settings</h1>
      <p>Manage your workspace preferences.</p>

      <div className="stat-card" style={{ marginTop: "25px" }}>
        <h2>Workspace Settings</h2>

        <div style={{ marginTop: "20px" }}>
          <label>Workspace Name</label>
          <input
            type="text"
            value={workspaceName}
            onChange={(event) => setWorkspaceName(event.target.value)}
            style={{
              display: "block",
              width: "100%",
              padding: "12px",
              marginTop: "8px",
              marginBottom: "20px",
              border: "1px solid #ddd",
              borderRadius: "8px"
            }}
          />
        </div>

        <div style={{ marginBottom: "20px" }}>
          <label>
            <input
              type="checkbox"
              checked={emailNotifications}
              onChange={(event) =>
                setEmailNotifications(event.target.checked)
              }
            />{" "}
            Enable email notifications
          </label>
        </div>

        <div style={{ marginBottom: "20px" }}>
          <label>
            <input
              type="checkbox"
              checked={darkMode}
              onChange={(event) => setDarkMode(event.target.checked)}
            />{" "}
            Enable dark mode
          </label>
        </div>

        <button
          onClick={handleSave}
          style={{
            padding: "12px 24px",
            background: "#4338ca",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer"
          }}
        >
          Save Settings
        </button>
      </div>
    </main>
  );
}

export default Settings;