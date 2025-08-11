// Options page script for LinkedIn AI Manager

document.addEventListener("DOMContentLoaded", async () => {
  await loadSettings();
  setupEventListeners();
  checkConnectionStatus();
});

// Load saved settings
async function loadSettings() {
  try {
    const result = await chrome.storage.sync.get({
      apiEndpoint: "http://localhost:8000",
      autoSync: true,
      syncFrequency: 30,
      browserNotifications: true,
      dailySummary: true,
    });

    // Populate form fields
    document.getElementById("api-endpoint").value = result.apiEndpoint;
    document.getElementById("auto-sync").checked = result.autoSync;
    document.getElementById("sync-frequency").value = result.syncFrequency;
    document.getElementById("browser-notifications").checked =
      result.browserNotifications;
    document.getElementById("daily-summary").checked = result.dailySummary;
  } catch (error) {
    console.error("Error loading settings:", error);
  }
}

// Save settings
async function saveSettings() {
  try {
    const settings = {
      apiEndpoint: document.getElementById("api-endpoint").value,
      autoSync: document.getElementById("auto-sync").checked,
      syncFrequency: parseInt(document.getElementById("sync-frequency").value),
      browserNotifications: document.getElementById("browser-notifications")
        .checked,
      dailySummary: document.getElementById("daily-summary").checked,
    };

    await chrome.storage.sync.set(settings);

    // Show success message
    showMessage("Settings saved successfully!", "success");

    // Update background script with new settings
    chrome.runtime.sendMessage({
      action: "updateSettings",
      settings: settings,
    });
  } catch (error) {
    console.error("Error saving settings:", error);
    showMessage("Error saving settings", "error");
  }
}

// Reset settings to defaults
async function resetSettings() {
  if (confirm("Are you sure you want to reset all settings to defaults?")) {
    const defaults = {
      apiEndpoint: "http://localhost:8000",
      autoSync: true,
      syncFrequency: 30,
      browserNotifications: true,
      dailySummary: true,
    };

    await chrome.storage.sync.set(defaults);
    await loadSettings(); // Reload form
    showMessage("Settings reset to defaults", "success");
  }
}

// Check connection status with backend
async function checkConnectionStatus() {
  const statusElement = document.getElementById("connection-status");

  try {
    const result = await chrome.storage.sync.get("apiEndpoint");
    const apiEndpoint = result.apiEndpoint || "http://localhost:8000";

    const response = await fetch(`${apiEndpoint}/health`, {
      method: "GET",
      timeout: 5000,
    });

    if (response.ok) {
      statusElement.textContent = "● Connected";
      statusElement.className = "status-indicator status-connected";
    } else {
      throw new Error("Server responded with error");
    }
  } catch (error) {
    console.error("Connection check failed:", error);
    statusElement.textContent = "● Disconnected";
    statusElement.className = "status-indicator status-disconnected";
  }
}

// Set up event listeners
function setupEventListeners() {
  // Save settings button
  document
    .getElementById("save-settings")
    .addEventListener("click", saveSettings);

  // Reset settings button
  document
    .getElementById("reset-settings")
    .addEventListener("click", resetSettings);

  // API endpoint change - recheck connection
  document.getElementById("api-endpoint").addEventListener("change", () => {
    setTimeout(checkConnectionStatus, 500);
  });
}

// Show message to user
function showMessage(message, type) {
  // Create message element
  const messageEl = document.createElement("div");
  messageEl.textContent = message;
  messageEl.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 12px 20px;
    border-radius: 6px;
    color: white;
    font-weight: 500;
    z-index: 1000;
    animation: slideIn 0.3s ease-out;
    ${
      type === "success"
        ? "background: linear-gradient(135deg, #057642, #16a75c);"
        : "background: linear-gradient(135deg, #cc1016, #d73502);"
    }
  `;

  document.body.appendChild(messageEl);

  // Remove after 3 seconds
  setTimeout(() => {
    messageEl.remove();
  }, 3000);
}
