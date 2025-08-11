import React from "react";
import { Users, Bell, Activity, TrendingUp } from "lucide-react";

const Dashboard = () => {
  // Mock data - will be replaced with API calls
  const stats = {
    totalContacts: 0,
    pendingReminders: 0,
    completedThisWeek: 0,
    networkScore: 0,
  };

  const recentActivity = [];
  const upcomingReminders = [];

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Dashboard</h1>
        <p className="page-subtitle">
          Welcome back! Here's an overview of your LinkedIn relationship
          management.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-4 mb-5">
        <div className="card">
          <div className="flex align-center gap-3 mb-2">
            <div className="stat-icon bg-blue">
              <Users size={24} />
            </div>
            <div>
              <div className="stat-value">{stats.totalContacts}</div>
              <div className="stat-label">Tracked Contacts</div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex align-center gap-3 mb-2">
            <div className="stat-icon bg-orange">
              <Bell size={24} />
            </div>
            <div>
              <div className="stat-value">{stats.pendingReminders}</div>
              <div className="stat-label">Pending Reminders</div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex align-center gap-3 mb-2">
            <div className="stat-icon bg-green">
              <Activity size={24} />
            </div>
            <div>
              <div className="stat-value">{stats.completedThisWeek}</div>
              <div className="stat-label">Completed This Week</div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex align-center gap-3 mb-2">
            <div className="stat-icon bg-purple">
              <TrendingUp size={24} />
            </div>
            <div>
              <div className="stat-value">{stats.networkScore}%</div>
              <div className="stat-label">Network Health</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-2">
        {/* Recent Activity */}
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Recent Activity</h2>
            <p className="card-subtitle">Latest updates from your network</p>
          </div>

          {recentActivity.length === 0 ? (
            <div className="empty-state">
              <Activity className="empty-state-icon" size={48} />
              <h3 className="empty-state-title">No Recent Activity</h3>
              <p className="empty-state-description">
                Start tracking contacts to see their LinkedIn activity here.
              </p>
              <button className="btn btn-primary">
                Add Your First Contact
              </button>
            </div>
          ) : (
            <div className="activity-list">
              {/* Activity items will be rendered here */}
            </div>
          )}
        </div>

        {/* Upcoming Reminders */}
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Upcoming Reminders</h2>
            <p className="card-subtitle">
              AI-generated interaction suggestions
            </p>
          </div>

          {upcomingReminders.length === 0 ? (
            <div className="empty-state">
              <Bell className="empty-state-icon" size={48} />
              <h3 className="empty-state-title">No Reminders Yet</h3>
              <p className="empty-state-description">
                Once you add contacts, AI will generate personalized reminders
                for you.
              </p>
            </div>
          ) : (
            <div className="reminder-list">
              {/* Reminder items will be rendered here */}
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card mt-5">
        <div className="card-header">
          <h2 className="card-title">Quick Actions</h2>
          <p className="card-subtitle">Common tasks to get started</p>
        </div>

        <div className="flex gap-3 flex-wrap">
          <button className="btn btn-primary">
            <Users size={18} />
            Add Contacts
          </button>
          <button className="btn btn-secondary">
            <Activity size={18} />
            Sync Now
          </button>
          <button className="btn btn-ghost">
            <Bell size={18} />
            View All Reminders
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
