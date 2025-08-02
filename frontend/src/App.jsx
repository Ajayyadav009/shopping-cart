import { useState, useEffect } from 'react';
import './App.css';

import Login from './screen/loginScreen';
import SignupScreen from './screen/signupScreen';
import ItemList from './screen/listItemsScreen';
import CartScreen from './screen/cartScreen';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [username, setUsername] = useState('');

  useEffect(() => {
    // Check if user is already logged in
    const userId = localStorage.getItem('userId');
    const storedUsername = localStorage.getItem('username');
    if (userId && storedUsername) {
      setIsLoggedIn(true);
      setUsername(storedUsername);
    }
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
    setUsername('');
    setShowCart(false);
  };

  const handleLogin = () => {
    const storedUsername = localStorage.getItem('username');
    setIsLoggedIn(true);
    setUsername(storedUsername || 'User');
  };

  const handleSignupSuccess = () => {
    setShowSignup(false);
    // User can now login with their new account
  };

  const switchToSignup = () => {
    setShowSignup(true);
  };

  const switchToLogin = () => {
    setShowSignup(false);
  };

  if (!isLoggedIn) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px'
      }}>
        {showSignup ? (
          <SignupScreen 
            onSignupSuccess={handleSignupSuccess}
            onSwitchToLogin={switchToLogin}
          />
        ) : (
          <Login 
            onLogin={handleLogin}
            onSwitchToSignup={switchToSignup}
          />
        )}
      </div>
    );
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#f8f9fa',
      fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      {/* Professional Website Header */}
      <header style={{ 
        backgroundColor: 'white',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
        borderBottom: '1px solid #e5e7eb',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <div style={{ 
          maxWidth: '1200px', 
          margin: '0 auto',
          padding: '0 24px'
        }}>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            height: '70px'
          }}>
            {/* Logo */}
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <h1 style={{ 
                margin: '0', 
                color: '#1f2937', 
                fontSize: '28px',
                fontWeight: '700',
                letterSpacing: '-0.025em'
              }}>
                ShopCart
              </h1>
            </div>
            
            {/* User Menu */}
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '20px'
            }}>
              <span style={{ 
                color: '#6b7280', 
                fontSize: '15px',
                fontWeight: '500'
              }}>
                Welcome, <span style={{ color: '#3b82f6', fontWeight: '600' }}>{username}</span>
              </span>
              <button 
                onClick={handleLogout}
                style={{
                  padding: '10px 20px',
                  backgroundColor: '#ef4444',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '500',
                  transition: 'all 0.2s ease',
                  boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)'
                }}
                onMouseOver={(e) => {
                  e.target.style.backgroundColor = '#dc2626';
                  e.target.style.transform = 'translateY(-1px)';
                }}
                onMouseOut={(e) => {
                  e.target.style.backgroundColor = '#ef4444';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main style={{ 
        maxWidth: '1200px', 
        margin: '0 auto', 
        padding: '48px 24px',
        minHeight: 'calc(100vh - 70px)'
      }}>
        {showCart ? <CartScreen /> : <ItemList />}
      </main>
    </div>
  );
}

export default App;
