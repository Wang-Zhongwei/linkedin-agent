import React, { useState } from "react";
import { Users, Plus, Search, Filter, ExternalLink } from "lucide-react";

const Contacts = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  // Mock data - will be replaced with API calls
  const contacts = [];
  const isLoading = false;

  const handleAddContact = () => {
    // TODO: Implement add contact modal or redirect
    console.log("Add contact clicked");
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleFilterChange = (e) => {
    setFilterStatus(e.target.value);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div className="flex justify-between align-center">
          <div>
            <h1 className="page-title">Contacts</h1>
            <p className="page-subtitle">
              Manage your tracked LinkedIn connections
            </p>
          </div>
          <button className="btn btn-primary" onClick={handleAddContact}>
            <Plus size={18} />
            Add Contact
          </button>
        </div>
      </div>

      {/* Search and Filter Bar */}
      <div className="card mb-4">
        <div className="flex gap-3 align-center">
          <div className="search-container flex-1">
            <div className="relative">
              <Search className="search-icon" size={18} />
              <input
                type="text"
                placeholder="Search contacts by name, company, or title..."
                className="form-input search-input"
                value={searchTerm}
                onChange={handleSearchChange}
              />
            </div>
          </div>

          <div className="filter-container">
            <div className="relative">
              <Filter className="filter-icon" size={18} />
              <select
                className="form-input filter-select"
                value={filterStatus}
                onChange={handleFilterChange}
              >
                <option value="all">All Contacts</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="high-priority">High Priority</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Contacts List */}
      <div className="card">
        {isLoading ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p className="loading-text">Loading contacts...</p>
          </div>
        ) : contacts.length === 0 ? (
          <div className="empty-state">
            <Users className="empty-state-icon" size={64} />
            <h3 className="empty-state-title">No Contacts Yet</h3>
            <p className="empty-state-description">
              Start building your AI-powered relationship management by adding
              your first LinkedIn contact.
              <br />
              Use the Chrome extension to quickly add contacts while browsing
              LinkedIn.
            </p>
            <div className="flex gap-2 justify-center">
              <button className="btn btn-primary" onClick={handleAddContact}>
                <Plus size={18} />
                Add Your First Contact
              </button>
              <button className="btn btn-secondary">
                <ExternalLink size={18} />
                Open LinkedIn
              </button>
            </div>
          </div>
        ) : (
          <div className="contacts-list">
            {/* Contact items will be rendered here */}
            <div className="contact-item">
              <div className="contact-avatar">JD</div>
              <div className="contact-info">
                <h4 className="contact-name">Sample Contact</h4>
                <p className="contact-title">Software Engineer at Tech Corp</p>
                <p className="contact-location">San Francisco, CA</p>
              </div>
              <div className="contact-stats">
                <div className="stat">
                  <span className="stat-value">3</span>
                  <span className="stat-label">Interactions</span>
                </div>
                <div className="stat">
                  <span className="stat-value">2d</span>
                  <span className="stat-label">Last Activity</span>
                </div>
              </div>
              <div className="contact-actions">
                <button className="btn btn-ghost">View</button>
                <button className="btn btn-secondary">Edit</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Contacts;
