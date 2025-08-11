import React from "react";
import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Users, Bell, Settings, Activity } from "lucide-react";
import "./Navbar.css";

const Navbar = () => {
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Dashboard", icon: LayoutDashboard },
    { path: "/contacts", label: "Contacts", icon: Users },
    { path: "/reminders", label: "Reminders", icon: Bell },
    { path: "/settings", label: "Settings", icon: Settings },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Brand */}
        <div className="navbar-brand">
          <Activity className="brand-icon" size={24} />
          <span className="brand-text">LinkedIn AI Manager</span>
        </div>

        {/* Navigation Links */}
        <div className="navbar-nav">
          {navItems.map(({ path, label, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              className={`nav-link ${location.pathname === path ? "active" : ""}`}
            >
              <Icon size={20} />
              <span className="nav-label">{label}</span>
            </Link>
          ))}
        </div>

        {/* User Actions */}
        <div className="navbar-actions">
          <button className="action-btn" title="Sync Now">
            <Activity size={18} />
          </button>
          <div className="user-avatar">
            <span>U</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
