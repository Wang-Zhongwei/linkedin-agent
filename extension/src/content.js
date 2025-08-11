// Content script for LinkedIn pages

console.log("LinkedIn AI Manager content script loaded");

// Check if we're on a LinkedIn profile page
function isProfilePage() {
  return (
    window.location.href.includes("/in/") ||
    window.location.href.includes("/profile/")
  );
}

// Extract profile information
function extractProfileInfo() {
  try {
    const nameElement =
      document.querySelector('h1[class*="top-card-layout__title"]') ||
      document.querySelector('h1[class*="text-heading-xlarge"]');
    const titleElement =
      document.querySelector('[class*="top-card-layout__headline"]') ||
      document.querySelector('[class*="text-body-medium break-words"]');

    return {
      name: nameElement?.textContent?.trim() || "Unknown",
      title: titleElement?.textContent?.trim() || "Unknown",
      profileUrl: window.location.href,
      extractedAt: new Date().toISOString(),
    };
  } catch (error) {
    console.error("Error extracting profile info:", error);
    return null;
  }
}

// Create and inject the "Add to AI Manager" button
function createAddButton() {
  const button = document.createElement("button");
  button.id = "linkedin-ai-add-button";
  button.className = "linkedin-ai-button";
  button.innerHTML = `
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
      <path d="M8 0C3.58 0 0 3.58 0 8s3.58 8 8 8 8-3.58 8-8-3.58-8-8-8zm4 9H9v3H7V9H4V7h3V4h2v3h3v2z"/>
    </svg>
    Add to AI Manager
  `;

  button.addEventListener("click", handleAddContact);
  return button;
}

// Handle adding contact to AI manager
async function handleAddContact() {
  const profileInfo = extractProfileInfo();
  if (!profileInfo) {
    console.error("Could not extract profile information");
    return;
  }

  try {
    const response = await chrome.runtime.sendMessage({
      action: "addContact",
      data: profileInfo,
    });

    if (response.success) {
      showNotification("Contact added to AI Manager!", "success");
      updateButtonState("added");
    } else {
      showNotification("Failed to add contact", "error");
    }
  } catch (error) {
    console.error("Error adding contact:", error);
    showNotification("Error adding contact", "error");
  }
}

// Update button visual state
function updateButtonState(state) {
  const button = document.getElementById("linkedin-ai-add-button");
  if (button) {
    switch (state) {
      case "added":
        button.innerHTML = "✓ Added to AI Manager";
        button.disabled = true;
        button.classList.add("added");
        break;
      case "loading":
        button.innerHTML = "Adding...";
        button.disabled = true;
        break;
    }
  }
}

// Show notification to user
function showNotification(message, type) {
  const notification = document.createElement("div");
  notification.className = `linkedin-ai-notification ${type}`;
  notification.textContent = message;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.remove();
  }, 3000);
}

// Inject button into profile page
function injectButton() {
  if (!isProfilePage()) return;

  // Remove existing button if present
  const existingButton = document.getElementById("linkedin-ai-add-button");
  if (existingButton) existingButton.remove();

  // Find a suitable location to inject the button
  const actionBar =
    document.querySelector('[class*="pv-s-profile-actions"]') ||
    document.querySelector('[class*="top-card-layout__cta-container"]') ||
    document.querySelector('[class*="pvs-profile-actions"]');

  if (actionBar) {
    const button = createAddButton();
    actionBar.appendChild(button);
  }
}

// Initialize when page loads
function initialize() {
  // Initial injection
  setTimeout(injectButton, 1000);

  // Watch for navigation changes (SPA routing)
  let lastUrl = location.href;
  new MutationObserver(() => {
    const url = location.href;
    if (url !== lastUrl) {
      lastUrl = url;
      setTimeout(injectButton, 1000);
    }
  }).observe(document, { subtree: true, childList: true });
}

// Start when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initialize);
} else {
  initialize();
}
