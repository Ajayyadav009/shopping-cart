import React, { useState } from "react";

const Login = ({ onLogin, onSwitchToSignup }) => {
  const [username, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    if (!username || !password) {
      setError("Username and password are required");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await fetch("http://localhost:5000/api/users/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      // Store user info in localStorage
      localStorage.setItem('userId', data.userId);
      localStorage.setItem('username', data.username);
      localStorage.setItem('token', data.token);

      onLogin();
    } catch (error) {
      console.error("Login error:", error);
      setError(error.message || "Login failed");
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
          Welcome Back! 👋
        </h2>
        <p style={{ 
          color: '#6c757d', 
          margin: '0',
          fontSize: '16px'
        }}>
          Sign in to your account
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
          placeholder="Enter your username"
          value={username}
          onChange={(e) => setUserName(e.target.value)}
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
          Password
        </label>
        <input
          type="password"
          placeholder="Enter your password"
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

      <button 
        onClick={handleLogin}
        disabled={loading}
        style={{ 
          width: "100%", 
          padding: "14px", 
          fontSize: "16px", 
          backgroundColor: loading ? "#bdc3c7" : "#3498db",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: loading ? "not-allowed" : "pointer",
          fontWeight: '600',
          transition: 'all 0.3s ease',
          boxShadow: loading ? 'none' : '0 4px 8px rgba(52, 152, 219, 0.3)'
        }}
        onMouseOver={(e) => {
          if (!loading) {
            e.target.style.backgroundColor = '#2980b9';
            e.target.style.transform = 'translateY(-2px)';
          }
        }}
        onMouseOut={(e) => {
          if (!loading) {
            e.target.style.backgroundColor = '#3498db';
            e.target.style.transform = 'translateY(0)';
          }
        }}
      >
        {loading ? "⏳ Signing in..." : "🔐 Sign In"}
      </button>

      <div style={{ marginTop: "24px", textAlign: "center" }}>
        <p style={{ 
          margin: '0 0 16px 0',
          color: '#6c757d',
          fontSize: '14px'
        }}>
          Don't have an account?
        </p>
        <button 
          onClick={onSwitchToSignup}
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
          Create a new account
        </button>
      </div>

      <div style={{ 
        marginTop: "24px", 
        padding: "16px", 
        backgroundColor: "#f8f9fa", 
        borderRadius: "8px",
        border: '1px solid #e9ecef'
      }}>
        <p style={{ 
          margin: "0", 
          fontSize: "13px", 
          color: "#6c757d",
          textAlign: 'center'
        }}>
          <strong>Demo Account:</strong><br />
          Username: <code style={{ backgroundColor: '#e9ecef', padding: '2px 4px', borderRadius: '4px' }}>admin</code><br />
          Password: <code style={{ backgroundColor: '#e9ecef', padding: '2px 4px', borderRadius: '4px' }}>admin123</code>
        </p>
      </div>
    </div>
  );
};

export default Login;
