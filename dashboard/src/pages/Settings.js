import React, { useState, useEffect } from "react";
import {
  Settings as SettingsIcon,
  User,
  Bell,
  Shield,
  Zap,
  Save,
  RefreshCw,
} from "lucide-react";

const Settings = () => {
  const [settings, setSettings] = useState({
    // Account settings
    email: "",
    linkedinProfile: "",

    // Sync settings
    autoSync: true,
    syncFrequency: 30, // minutes
    maxConcurrentScrapes: 3,

    // Notification settings
    browserNotifications: true,
    emailNotifications: false,
    dailySummary: true,
    reminderFrequency: "daily",

    // AI settings
    aiReminders: true,
    confidenceThreshold: 70,
    messagePersonalization: true,

    // Privacy settings
    dataRetention: 90, // days
    shareAnalytics: false,
  });

  const [isSaving, setIsSaving] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState("checking");

  useEffect(() => {
    // Check backend connection
    checkConnection();
    // Load saved settings
    loadSettings();
  }, []);

  const checkConnection = async () => {
    try {
      // TODO: Replace with actual API call
      setTimeout(() => {
        setConnectionStatus("connected");
      }, 1000);
    } catch (error) {
      setConnectionStatus("disconnected");
    }
  };

  const loadSettings = async () => {
    // TODO: Load settings from API
    console.log("Loading settings...");
  };

  const handleInputChange = (key, value) => {
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleSaveSettings = async () => {
    setIsSaving(true);
    try {
      // TODO: Save settings to API
      console.log("Saving settings:", settings);
      await new Promise((resolve) => setTimeout(resolve, 1000)); // Mock delay
    } catch (error) {
      console.error("Error saving settings:", error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleTestSync = async () => {
    // TODO: Trigger test sync
    console.log("Testing sync...");
  };

  const getConnectionStatusColor = () => {
    switch (connectionStatus) {
      case "connected":
        return "status-success";
      case "disconnected":
        return "status-error";
      case "checking":
        return "status-info";
      default:
        return "status-info";
    }
  };

  const getConnectionStatusText = () => {
    switch (connectionStatus) {
      case "connected":
        return "Connected";
      case "disconnected":
        return "Disconnected";
      case "checking":
        return "Checking...";
      default:
        return "Unknown";
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Settings</h1>
        <p className="page-subtitle">
          Configure your LinkedIn AI Manager preferences
        </p>
      </div>

      <div className="grid grid-2">
        {/* Account Settings */}
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">
              <User size={20} />
              Account
            </h2>
          </div>

          <div className="settings-section">
            <div className="form-group">
              <label className="form-label">Connection Status</label>
              <div className={`status-indicator ${getConnectionStatusColor()}`}>
                ● {getConnectionStatusText()}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-input"
                value={settings.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                placeholder="your.email@example.com"
              />
            </div>

            <div className="form-group">
              <label className="form-label">LinkedIn Profile</label>
              <input
                type="url"
                className="form-input"
                value={settings.linkedinProfile}
                onChange={(e) =>
                  handleInputChange("linkedinProfile", e.target.value)
                }
                placeholder="https://linkedin.com/in/yourprofile"
              />
            </div>
          </div>
        </div>

        {/* Sync Settings */}
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">
              <RefreshCw size={20} />
              Sync & Data
            </h2>
          </div>

          <div className="settings-section">
            <div className="form-group">
              <div className="flex justify-between align-center">
                <label className="form-label">Auto Sync</label>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.autoSync}
                    onChange={(e) =>
                      handleInputChange("autoSync", e.target.checked)
                    }
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              <p className="form-help">Automatically sync data with LinkedIn</p>
            </div>

            <div className="form-group">
              <label className="form-label">Sync Frequency</label>
              <select
                className="form-input"
                value={settings.syncFrequency}
                onChange={(e) =>
                  handleInputChange("syncFrequency", parseInt(e.target.value))
                }
                disabled={!settings.autoSync}
              >
                <option value={15}>Every 15 minutes</option>
                <option value={30}>Every 30 minutes</option>
                <option value={60}>Every hour</option>
                <option value={120}>Every 2 hours</option>
              </select>
            </div>

            <div className="form-group">
              <button className="btn btn-secondary" onClick={handleTestSync}>
                <Zap size={16} />
                Test Sync Now
              </button>
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">
              <Bell size={20} />
              Notifications
            </h2>
          </div>

          <div className="settings-section">
            <div className="form-group">
              <div className="flex justify-between align-center">
                <label className="form-label">Browser Notifications</label>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.browserNotifications}
                    onChange={(e) =>
                      handleInputChange(
                        "browserNotifications",
                        e.target.checked,
                      )
                    }
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </div>

            <div className="form-group">
              <div className="flex justify-between align-center">
                <label className="form-label">Daily Summary</label>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.dailySummary}
                    onChange={(e) =>
                      handleInputChange("dailySummary", e.target.checked)
                    }
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Reminder Frequency</label>
              <select
                className="form-input"
                value={settings.reminderFrequency}
                onChange={(e) =>
                  handleInputChange("reminderFrequency", e.target.value)
                }
              >
                <option value="realtime">Real-time</option>
                <option value="daily">Daily digest</option>
                <option value="weekly">Weekly summary</option>
              </select>
            </div>
          </div>
        </div>

        {/* Privacy Settings */}
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">
              <Shield size={20} />
              Privacy & Security
            </h2>
          </div>

          <div className="settings-section">
            <div className="form-group">
              <label className="form-label">Data Retention (days)</label>
              <input
                type="number"
                className="form-input"
                value={settings.dataRetention}
                onChange={(e) =>
                  handleInputChange("dataRetention", parseInt(e.target.value))
                }
                min="30"
                max="365"
              />
              <p className="form-help">How long to keep scraped data</p>
            </div>

            <div className="form-group">
              <div className="flex justify-between align-center">
                <label className="form-label">Share Anonymous Analytics</label>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.shareAnalytics}
                    onChange={(e) =>
                      handleInputChange("shareAnalytics", e.target.checked)
                    }
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              <p className="form-help">
                Help improve the service with anonymous usage data
              </p>
            </div>

            <div className="form-group">
              <button className="btn btn-ghost">Export My Data</button>
              <button className="btn btn-ghost text-red">Delete Account</button>
            </div>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="card mt-4">
        <div className="flex justify-between align-center">
          <p className="text-gray">
            Changes are saved automatically to your browser and synced with the
            server.
          </p>
          <button
            className="btn btn-primary"
            onClick={handleSaveSettings}
            disabled={isSaving}
          >
            {isSaving ? (
              <>
                <div className="loading-spinner"></div>
                Saving...
              </>
            ) : (
              <>
                <Save size={16} />
                Save Settings
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
