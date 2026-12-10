
import { useState } from "react";
import api from "../api/api";

function TaskCard({ taskId, title, description, status, priority }) {
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerateSummary = async () => {
    try {
      setLoading(true);
      setError("");
      setSummary("");

      const response = await api.post(
        `/ai/summarize/${taskId}`
      );

      setSummary(response.data.data.summary);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to generate AI summary. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="task-card">
      <h3>{title}</h3>

      <p>{description}</p>

      <div className="task-details">
        <span className="status">{status}</span>
        <span className="priority">{priority}</span>
      </div>

      <button
        type="button"
        onClick={handleGenerateSummary}
        disabled={loading || !taskId}
        className="ai-summary-button"
      >
        {loading ? "Generating..." : "✨ Generate AI Summary"}
      </button>

      {error && (
        <p className="ai-error">{error}</p>
      )}

      {summary && (
        <div className="ai-summary">
          <h4>✨ AI Generated Summary</h4>
          <p>{summary}</p>
        </div>
      )}
    </div>
  );
}

export default TaskCard;