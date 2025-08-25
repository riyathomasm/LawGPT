import React, { useState, useEffect } from 'react';
import { Mail, Lock, User, Eye, EyeOff } from 'lucide-react';
import '../style/login.css'; // Import the CSS file

// --- In-memory user storage (for demonstration) ---
const userDatabase = new Map();

// --- Main App Component ---
export default function App() {
    const [loggedInUser, setLoggedInUser] = useState(null);

    // This function gets called by the LoginModal on successful login/signup
    const handleLogin = (userData) => {
        setLoggedInUser(userData);
    };

    const handleLogout = () => {
        setLoggedInUser(null);
    };

    // Effect to handle the "redirect" after login
    useEffect(() => {
        if (loggedInUser) {
            // After 2 seconds, "redirect" back to the login page by logging out
            const timer = setTimeout(() => {
                handleLogout();
            }, 2000); // 2-second delay to show the welcome message

            // Cleanup the timer if the component unmounts or user changes
            return () => clearTimeout(timer);
        }
    }, [loggedInUser]);

    return (
        <div className="app-container">
            {loggedInUser ? (
                <LoggedInView user={loggedInUser} onLogout={handleLogout} />
            ) : (
                <LoginModal onLogin={handleLogin} />
            )}
        </div>
    );
}


// --- Logged In View (displays after successful login) ---
function LoggedInView({ user, onLogout }) {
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


// --- Login/Signup Modal Component ---
function LoginModal({ onLogin }) {
  const [isSignup, setIsSignup] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));

    if (isSignup) {
      // --- Sign up validation ---
      if (formData.password !== formData.confirmPassword) {
        setError('Passwords do not match');
        setIsLoading(false);
        return;
      }
      if (formData.password.length < 6) {
        setError('Password must be at least 6 characters long');
        setIsLoading(false);
        return;
      }
      if (userDatabase.has(formData.email)) {
        setError('Email already exists');
        setIsLoading(false);
        return;
      }
      
      // Create new user
      const userData = {
        id: Date.now().toString(),
        email: formData.email,
        firstName: formData.firstName,
        lastName: formData.lastName
      };
      // Store user with password in our "database"
      userDatabase.set(formData.email, { ...userData, password: formData.password });
      setIsLoading(false);
      onLogin(userData); // Pass user data up to the parent component
    } else {
      // --- Sign in validation ---
      const storedUser = userDatabase.get(formData.email);
      if (storedUser && storedUser.password === formData.password) {
        const { password, ...userData } = storedUser; // Don't pass password to parent
        setIsLoading(false);
        onLogin(userData);
      } else {
        setError('Invalid email or password');
        setIsLoading(false);
      }
    }
  };

  return (
    <div className="form-container">
      <h1 className="header-form">
        {isSignup ? 'Create Account' : 'Welcome Back'}
      </h1>
      
      {error && (
        <div className="error-box">
          {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="form">
        {isSignup && (
          <div className="name-fields">
            <div style={{ flex: 1 }}>
              <label className="label">First Name</label>
              <div className="input-wrapper">
                <User size={18} className="icon" />
                <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} className="input with-icon" placeholder="First name" required />
              </div>
            </div>
            <div style={{ flex: 1 }}>
              <label className="label">Last Name</label>
              <div className="input-wrapper">
                <User size={18} className="icon" />
                <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="input with-icon" placeholder="Last name" required />
              </div>
            </div>
          </div>
        )}

        <div>
          <label className="label">Email Address</label>
          <div className="input-wrapper">
            <Mail size={18} className="icon" />
            <input type="email" name="email" value={formData.email} onChange={handleChange} className="input with-icon" placeholder="Enter your email" required />
          </div>
        </div>

        <div>
          <label className="label">Password</label>
          <div className="input-wrapper">
            <Lock size={18} className="icon" />
            <input type={showPassword ? 'text' : 'password'} name="password" value={formData.password} onChange={handleChange} className="input with-icon with-eye-icon" placeholder="Enter your password" required />
            <button type="button" onClick={() => setShowPassword(!showPassword)} className="eye-icon">
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {isSignup && (
          <div>
            <label className="label">Confirm Password</label>
            <div className="input-wrapper">
              <Lock size={18} className="icon" />
              <input type={showConfirmPassword ? 'text' : 'password'} name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} className="input with-icon with-eye-icon" placeholder="Confirm your password" required />
              <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="eye-icon">
                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
        )}

        <button type="submit" disabled={isLoading} className="button">
          {isLoading ? (isSignup ? 'Creating...' : 'Signing In...') : (isSignup ? 'Create Account' : 'Sign In')}
        </button>
      </form>

      <div className="toggle-text">
        {isSignup ? "Already have an account?" : "Don't have an account?"}{' '}
        <button onClick={() => setIsSignup(!isSignup)} className="toggle-button">
          {isSignup ? 'Sign in' : 'Sign up'}
        </button>
      </div>
    </div>
  );
}
