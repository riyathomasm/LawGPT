import React, { useState } from "react";
import { FaShieldAlt, FaUserCircle } from "react-icons/fa";
import LoginModal from "../pages/login.jsx";
import LoadingSpinner from "../comp/spinner.jsx";
import "../style/header.css";

// Temporary in-memory user reference (sync with LoginModal)
let currentUser = null;

export default function Header() {
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(currentUser);

  // Handle "Get Started" button
  const handleGetStarted = () => {
    setLoading(true);
    setTimeout(() => {
      window.open("/upload", "_blank");
      setLoading(false);
    }, 1200);
  };

  // Logout
  const handleLogout = () => {
    currentUser = null;
    setUser(null);
  };

  // Login callback from LoginModal
  const handleLogin = (userData) => {
    currentUser = userData;
    setUser(userData);
    setShowLogin(false);
  };

  return (
    <>
      <header className="header">
        <div className="header-left">
          <h2>LAWGPT</h2>
        </div>
        <div className="header-right">
          <button className="header-btn" onClick={handleGetStarted}>
            Get Started
          </button>

          {user ? (
            <div className="user-dropdown">
              <div className="profile-icon" title={`Logged in as ${user.email}`}>
                <FaUserCircle size={28} />
              </div>
              <span className="user-name">{user.firstName}</span>
              <button className="header-btn btn-logout" onClick={handleLogout}>
                Logout
              </button>
            </div>
          ) : (
            <button className="header-btn" onClick={() => setShowLogin(true)}>
              Login / Sign Up
            </button>
          )}

          <button
            className="header-icon-btn"
            title="Privacy Policy"
            onClick={() => setShowPrivacy(true)}
          >
            <FaShieldAlt />
          </button>
        </div>
      </header>

      {loading && <LoadingSpinner />}

      {showPrivacy && (
        <div className="modal-overlay" onClick={() => setShowPrivacy(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <PrivacyModal />
          </div>
        </div>
      )}

      {showLogin && (
        <div className="modal-overlay" onClick={() => setShowLogin(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <LoginModal onLogin={handleLogin} />
          </div>
        </div>
      )}
    </>
  );
}

  