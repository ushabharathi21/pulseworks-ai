import { useEffect, useState } from "react";
import { Activity, Clock, User, AlertCircle } from "lucide-react";

import api from "../api/api";
import socket from "../socket";

function ActivityFeed() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const mergeActivities = (previous, incoming) => {
      const combined = [...incoming, ...previous];

      return Array.from(
        new Map(
          combined.map((item) => [item._id, item])
        ).values()
      ).sort(
        (a, b) =>
          new Date(b.createdAt) - new Date(a.createdAt)
      );
    };

    const handleNewActivity = (activity) => {
      setActivities((previous) =>
        mergeActivities(previous, [activity])
      );
    };

    socket.on("activity:new", handleNewActivity);

    const fetchActivities = async () => {
      try {
        const response = await api.get("/activities");

        if (active) {
          setActivities((previous) =>
            mergeActivities(previous, response.data.data || [])
          );
          setError("");
        }
      } catch (err) {
        if (active) {
          setError(
            err.response?.data?.message ||
              "Unable to load activities."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchActivities();

    return () => {
      active = false;
      socket.off("activity:new", handleNewActivity);
    };
  }, []);

  const formatDate = (date) => {
    return new Date(date).toLocaleString();
  };

  if (loading) {
    return (
      <div className="activity-state">
        <div className="activity-spinner"></div>
        <p>Loading workspace activities...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="activity-state activity-error">
        <AlertCircle size={22} />
        <p>{error}</p>
      </div>
    );
  }

  if (activities.length === 0) {
    return (
      <div className="activity-empty">
        <Activity size={34} />
        <h3>No activities yet</h3>
        <p>Your workspace activities will appear here.</p>
      </div>
    );
  }

  return (
    <div className="activity-timeline">
      {activities.map((activity) => (
        <article className="activity-entry" key={activity._id}>
          <div className="activity-timeline-icon">
            <Activity size={18} />
          </div>

          <div className="activity-entry-content">
            <div className="activity-entry-top">
              <h3>{activity.description}</h3>
              <span className="activity-type">Activity</span>
            </div>

            <div className="activity-entry-meta">
              <span>
                <User size={14} />
                {activity.user?.name || "User"}
              </span>

              <span>
                <Clock size={14} />
                {formatDate(activity.createdAt)}
              </span>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export default ActivityFeed;
