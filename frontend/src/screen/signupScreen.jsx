import React, { useState } from "react";

const SignupScreen = ({ onSignupSuccess, onSwitchToLogin }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSignup = async () => {
    if (!username || !password || !confirmPassword) {
      setError("All fields are required");
      return;
    }

    if (username.length < 3) {
      setError("Username must be at least 3 characters long");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await fetch("http://localhost:5000/api/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Signup failed");
      }

      alert("Signup successful! Please login with your new account.");
      onSignupSuccess();
    } catch (error) {
      console.error("Signup error:", error);
      setError(error.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      backgroundColor: 'white',
      padding: '40px',
      borderRadius: '16px',
      boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
      width: '100%',
      maxWidth: '400px',
      border: '1px solid #e9ecef'
    }}>
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h2 style={{ 
          color: '#2c3e50', 
          margin: '0 0 10px 0',
          fontSize: '28px',
          fontWeight: '600'
        }}>
          Create Account ✨
        </h2>
        <p style={{ 
          color: '#6c757d', 
          margin: '0',
          fontSize: '16px'
        }}>
          Join us and start shopping!
        </p>
      </div>
      
      {error && (
        <div style={{ 
          color: "#e74c3c", 
          backgroundColor: "#fdf2f2", 
          padding: "12px", 
          borderRadius: "8px", 
          marginBottom: "20px",
          border: '1px solid #fecaca',
          fontSize: '14px'
        }}>
          ⚠️ {error}
        </div>
      )}

      <div style={{ marginBottom: "20px" }}>
        <label style={{ 
          display: 'block', 
          marginBottom: '8px', 
          color: '#2c3e50',
          fontSize: '14px',
          fontWeight: '500'
        }}>
          Username
        </label>
        <input
          type="text"
          placeholder="Choose a username (min 3 characters)"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ 
            width: "100%", 
            padding: "12px 16px", 
            fontSize: "16px",
            border: '1px solid #e9ecef',
            borderRadius: '8px',
            boxSizing: 'border-box',
            transition: 'border-color 0.3s ease'
          }}
          onFocus={(e) => {
            e.target.style.borderColor = '#3498db';
            e.target.style.outline = 'none';
          }}
          onBlur={(e) => {
            e.target.style.borderColor = '#e9ecef';
          }}
        />
      </div>

      <div style={{ marginBottom: "20px" }}>
        <label style={{ 
          display: 'block', 
          marginBottom: '8px', 
          color: '#2c3e50',
          fontSize: '14px',
          fontWeight: '500'
        }}>
          Password
        </label>
        <input
          type="password"
          placeholder="Create a password (min 6 characters)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ 
            width: "100%", 
            padding: "12px 16px", 
            fontSize: "16px",
            border: '1px solid #e9ecef',
            borderRadius: '8px',
            boxSizing: 'border-box',
            transition: 'border-color 0.3s ease'
          }}
          onFocus={(e) => {
            e.target.style.borderColor = '#3498db';
            e.target.style.outline = 'none';
          }}
          onBlur={(e) => {
            e.target.style.borderColor = '#e9ecef';
          }}
        />
      </div>

      <div style={{ marginBottom: "24px" }}>
        <label style={{ 
          display: 'block', 
          marginBottom: '8px', 
          color: '#2c3e50',
          fontSize: '14px',
          fontWeight: '500'
        }}>
          Confirm Password
        </label>
        <input
          type="password"
          placeholder="Confirm your password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          style={{ 
            width: "100%", 
            padding: "12px 16px", 
            fontSize: "16px",
            border: '1px solid #e9ecef',
            borderRadius: '8px',
            boxSizing: 'border-box',
            transition: 'border-color 0.3s ease'
          }}
          onFocus={(e) => {
            e.target.style.borderColor = '#3498db';
            e.target.style.outline = 'none';
          }}
          onBlur={(e) => {
            e.target.style.borderColor = '#e9ecef';
          }}
        />
      </div>

      <button 
        onClick={handleSignup}
        disabled={loading}
        style={{ 
          width: "100%", 
          padding: "14px", 
          fontSize: "16px", 
          backgroundColor: loading ? "#bdc3c7" : "#27ae60",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: loading ? "not-allowed" : "pointer",
          fontWeight: '600',
          transition: 'all 0.3s ease',
          boxShadow: loading ? 'none' : '0 4px 8px rgba(39, 174, 96, 0.3)'
        }}
        onMouseOver={(e) => {
          if (!loading) {
            e.target.style.backgroundColor = '#229954';
            e.target.style.transform = 'translateY(-2px)';
          }
        }}
        onMouseOut={(e) => {
          if (!loading) {
            e.target.style.backgroundColor = '#27ae60';
            e.target.style.transform = 'translateY(0)';
          }
        }}
      >
        {loading ? "⏳ Creating Account..." : "🚀 Create Account"}
      </button>

      <div style={{ marginTop: "24px", textAlign: "center" }}>
        <p style={{ 
          margin: '0 0 16px 0',
          color: '#6c757d',
          fontSize: '14px'
        }}>
          Already have an account?
        </p>
        <button 
          onClick={onSwitchToLogin}
          style={{ 
            background: "none", 
            border: "none", 
            color: "#3498db", 
            cursor: "pointer",
            textDecoration: "underline",
            fontSize: '14px',
            fontWeight: '500'
          }}
        >
          Sign in to your account
        </button>
      </div>
    </div>
  );
};

export default SignupScreen; 