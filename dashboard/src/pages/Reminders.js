import React, { useState } from "react";
import { Bell, Clock, CheckCircle, X, Copy, ExternalLink } from "lucide-react";

const Reminders = () => {
  const [filterStatus, setFilterStatus] = useState("pending");

  // Mock data - will be replaced with API calls
  const reminders = [];
  const isLoading = false;

  const handleStatusFilter = (status) => {
    setFilterStatus(status);
  };

  const handleMarkCompleted = (reminderId) => {
    // TODO: Implement mark as completed
    console.log("Mark completed:", reminderId);
  };

  const handleDismiss = (reminderId) => {
    // TODO: Implement dismiss reminder
    console.log("Dismiss:", reminderId);
  };

  const handleCopyMessage = (message) => {
    navigator.clipboard.writeText(message);
    // TODO: Show toast notification
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "pending":
        return "status-warning";
      case "completed":
        return "status-success";
      case "dismissed":
        return "status-error";
      default:
        return "status-info";
    }
  };

  const getReminderIcon = (type) => {
    switch (type) {
      case "congratulate":
        return "🎉";
      case "follow_up":
        return "💼";
      case "engage_content":
        return "👍";
      case "reconnect":
        return "🤝";
      case "opportunity":
        return "💡";
      default:
        return "📝";
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Reminders</h1>
        <p className="page-subtitle">
          AI-generated suggestions to strengthen your professional relationships
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="card mb-4">
        <div className="filter-tabs">
          {[
            { key: "pending", label: "Pending", count: 0 },
            { key: "completed", label: "Completed", count: 0 },
            { key: "all", label: "All", count: 0 },
          ].map(({ key, label, count }) => (
            <button
              key={key}
              className={`filter-tab ${filterStatus === key ? "active" : ""}`}
              onClick={() => handleStatusFilter(key)}
            >
              {label}
              {count > 0 && <span className="tab-badge">{count}</span>}
            </button>
          ))}
        </div>
      </div>

      {/* Reminders List */}
      <div className="reminders-container">
        {isLoading ? (
          <div className="card">
            <div className="loading-container">
              <div className="loading-spinner"></div>
              <p className="loading-text">Loading reminders...</p>
            </div>
          </div>
        ) : reminders.length === 0 ? (
          <div className="card">
            <div className="empty-state">
              <Bell className="empty-state-icon" size={64} />
              <h3 className="empty-state-title">No Reminders Yet</h3>
              <p className="empty-state-description">
                Once you start tracking contacts and they have LinkedIn
                activity, our AI will generate personalized interaction
                suggestions for you.
              </p>
              <div className="flex gap-2 justify-center">
                <button className="btn btn-primary">Add Contacts</button>
                <button className="btn btn-secondary">Sync Now</button>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid gap-3">
            {/* Sample reminder card */}
            <div className="card reminder-card">
              <div className="reminder-header">
                <div className="flex align-center gap-3">
                  <div className="reminder-type-icon">🎉</div>
                  <div className="flex-1">
                    <h4 className="reminder-contact">Sample Contact</h4>
                    <p className="reminder-company">
                      Software Engineer at Tech Corp
                    </p>
                  </div>
                  <div className="reminder-status">
                    <span className="status-indicator status-warning">
                      Pending
                    </span>
                  </div>
                </div>
              </div>

              <div className="reminder-content">
                <h5 className="reminder-title">Congratulate on New Position</h5>
                <p className="reminder-description">
                  Sample Contact just started a new position as Senior Software
                  Engineer. This is a great opportunity to congratulate them and
                  strengthen your connection.
                </p>

                <div className="suggested-message">
                  <h6 className="suggestion-label">Suggested Message:</h6>
                  <div className="message-box">
                    <p>
                      "Hi Sample, congratulations on your new role as Senior
                      Software Engineer! Wishing you all the best in this
                      exciting new chapter."
                    </p>
                    <button
                      className="copy-btn"
                      onClick={() =>
                        handleCopyMessage(
                          "Hi Sample, congratulations on your new role!",
                        )
                      }
                      title="Copy message"
                    >
                      <Copy size={14} />
                    </button>
                  </div>
                </div>

                <div className="reminder-meta">
                  <div className="meta-item">
                    <Clock size={14} />
                    <span>2 hours ago</span>
                  </div>
                  <div className="meta-item confidence">
                    <span>Confidence: 95%</span>
                  </div>
                </div>
              </div>

              <div className="reminder-actions">
                <button
                  className="btn btn-primary"
                  onClick={() => handleMarkCompleted("sample-id")}
                >
                  <CheckCircle size={16} />
                  Mark Completed
                </button>
                <button className="btn btn-secondary">
                  <ExternalLink size={16} />
                  View on LinkedIn
                </button>
                <button
                  className="btn btn-ghost"
                  onClick={() => handleDismiss("sample-id")}
                >
                  <X size={16} />
                  Dismiss
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Reminders;
