// Background service worker for LinkedIn AI Manager

// Configuration
const API_BASE_URL = "http://localhost:8000";

// Initialize extension
chrome.runtime.onInstalled.addListener(() => {
  console.log("LinkedIn AI Manager installed");
});

// Handle messages from content scripts and popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  switch (request.action) {
    case "addContact":
      handleAddContact(request.data, sendResponse);
      break;
    case "getContacts":
      handleGetContacts(sendResponse);
      break;
    case "authenticateUser":
      handleAuthentication(sendResponse);
      break;
    default:
      sendResponse({ error: "Unknown action" });
  }
  return true; // Keep message channel open for async response
});

// Contact management functions
async function handleAddContact(contactData, sendResponse) {
  try {
    // TODO: Implement contact addition logic
    console.log("Adding contact:", contactData);
    sendResponse({ success: true });
  } catch (error) {
    sendResponse({ error: error.message });
  }
}

async function handleGetContacts(sendResponse) {
  try {
    // TODO: Implement contact retrieval logic
    console.log("Getting contacts");
    sendResponse({ contacts: [] });
  } catch (error) {
    sendResponse({ error: error.message });
  }
}

async function handleAuthentication(sendResponse) {
  try {
    // TODO: Implement authentication logic
    console.log("Authenticating user");
    sendResponse({ authenticated: false });
  } catch (error) {
    sendResponse({ error: error.message });
  }
}

// Periodic sync with backend
async function syncWithBackend() {
  // TODO: Implement periodic sync logic
  console.log("Syncing with backend");
}

// Set up periodic sync
chrome.alarms.create("syncBackend", { periodInMinutes: 30 });
chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === "syncBackend") {
    syncWithBackend();
  }
});
