// Popup script for LinkedIn AI Manager

document.addEventListener("DOMContentLoaded", async () => {
  await loadPopupData();
  setupEventListeners();
});

// Load data for popup
async function loadPopupData() {
  try {
    // Get contacts and reminders data
    const response = await chrome.runtime.sendMessage({
      action: "getContacts",
    });

    if (response.error) {
      console.error("Error loading data:", response.error);
      return;
    }

    // Update status display
    updateContactCount(response.contacts?.length || 0);
    updateReminderCount(response.reminders?.length || 0);
    updateLastSync(response.lastSync);

    // Display recent reminders
    displayRecentReminders(response.reminders || []);
  } catch (error) {
    console.error("Error in loadPopupData:", error);
  }
}

// Update contact count display
function updateContactCount(count) {
  document.getElementById("contact-count").textContent = count;
}

// Update reminder count display
function updateReminderCount(count) {
  document.getElementById("reminder-count").textContent = count;
}

// Update last sync time display
function updateLastSync(timestamp) {
  const element = document.getElementById("last-sync");
  if (timestamp) {
    const date = new Date(timestamp);
    element.textContent = formatTimeAgo(date);
  } else {
    element.textContent = "Never";
  }
}

// Display recent reminders
function displayRecentReminders(reminders) {
  const container = document.getElementById("recent-reminders");

  if (!reminders.length) {
    container.innerHTML =
      '<div class="reminder-item">No recent reminders</div>';
    return;
  }

  container.innerHTML = reminders
    .slice(0, 3)
    .map(
      (reminder) => `
    <div class="reminder-item">
      <div class="reminder-contact">${reminder.contactName}</div>
      <div class="reminder-reason">${reminder.reason}</div>
    </div>
  `,
    )
    .join("");
}

// Set up event listeners
function setupEventListeners() {
  // Open dashboard button
  document.getElementById("open-dashboard").addEventListener("click", () => {
    chrome.tabs.create({ url: "http://localhost:3000" });
    window.close();
  });

  // Sync now button
  document.getElementById("sync-now").addEventListener("click", async () => {
    const button = document.getElementById("sync-now");
    button.textContent = "Syncing...";
    button.disabled = true;

    try {
      await chrome.runtime.sendMessage({ action: "syncNow" });
      await loadPopupData(); // Refresh data
    } catch (error) {
      console.error("Error syncing:", error);
    } finally {
      button.textContent = "Sync Now";
      button.disabled = false;
    }
  });
}

// Utility function to format time ago
function formatTimeAgo(date) {
  const now = new Date();
  const diffInSeconds = Math.floor((now - date) / 1000);

  if (diffInSeconds < 60) {
    return "Just now";
  }

  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) {
    return `${diffInMinutes}m ago`;
  }

  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) {
    return `${diffInHours}h ago`;
  }

  const diffInDays = Math.floor(diffInHours / 24);
  return `${diffInDays}d ago`;
}
