// src/components/LoggedInView.jsx
import React from 'react';

// This component is purely for displaying the logged-in state.
export default function LoggedInView({ user, onLogout }) {
    return (
        <div className="form-container">
            <h1 className="header-form">Welcome Back!</h1>
            <p className="welcome-text">
                You are logged in as {user.firstName} {user.lastName}.
            </p>
            <div className="user-info">
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>ID:</strong> {user.id}</p>
            </div>
            <p className="welcome-text">Redirecting shortly...</p>
            <div className="profile-icon-wrapper" title="Sign Out" onClick={onLogout}>
                <div className="profile-icon">
                    {user.firstName.charAt(0)}{user.lastName.charAt(0)}
                </div>
            </div>
        </div>
    );
}