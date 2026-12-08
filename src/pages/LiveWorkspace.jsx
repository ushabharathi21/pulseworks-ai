
import { useEffect, useState } from "react";
import {
  Activity,
  Radio,
  ShieldCheck,
  Clock,
  RefreshCw
} from "lucide-react";

import ActivityFeed from "../components/ActivityFeed";
import socket from "../socket";

import "./LiveWorkspace.css";

function LiveWorkspace() {
  const [isConnected, setIsConnected] = useState(socket.connected);

  useEffect(() => {
    const handleConnect = () => setIsConnected(true);
    const handleDisconnect = () => setIsConnected(false);

    socket.on("connect", handleConnect);
    socket.on("disconnect", handleDisconnect);

    setIsConnected(socket.connected);

    return () => {
      socket.off("connect", handleConnect);
      socket.off("disconnect", handleDisconnect);
    };
  }, []);

  return (
    <main className="live-workspace-page">
      <header className="live-workspace-header">
        <div>
          <div className="live-workspace-eyebrow">
            <Activity size={16} />
            WORKSPACE
          </div>

          <h1>Live Workspace</h1>

          <p>
            Monitor your workspace activities and stay updated
            with real-time changes.
          </p>
        </div>

        <div className={`live-connection ${isConnected ? "connected" : "disconnected"}`}>
          <span className="connection-dot"></span>
          {isConnected ? "Connected" : "Disconnected"}
        </div>
      </header>

      <section className="live-overview">
        <div className="live-overview-card">
          <div className="overview-icon purple">
            <Radio size={22} />
          </div>
          <div>
            <h3>Real-time updates</h3>
            <p>Powered by Socket.IO</p>
          </div>
        </div>

        <div className="live-overview-card">
          <div className="overview-icon green">
            <ShieldCheck size={22} />
          </div>
          <div>
            <h3>Secure workspace</h3>
            <p>Authenticated activity feed</p>
          </div>
        </div>

        <div className="live-overview-card">
          <div className="overview-icon orange">
            <Clock size={22} />
          </div>
          <div>
            <h3>Activity history</h3>
            <p>Recent workspace actions</p>
          </div>
        </div>
      </section>

      <section className="live-activity-section">
        <div className="live-section-header">
          <div>
            <h2>Recent Activity</h2>
            <p>Track the latest changes in your workspace.</p>
          </div>

          <div className="live-feed-status">
            <span className="connection-dot"></span>
            LIVE FEED
          </div>
        </div>

        <ActivityFeed />
      </section>

      <footer className="live-workspace-footer">
        <RefreshCw size={14} />
        Activity updates automatically when new events occur.
      </footer>
    </main>
  );
}

export default LiveWorkspace;