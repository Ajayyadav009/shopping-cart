// src/pages/Cart.js
import React, { useEffect, useState } from 'react';

const CartScreen = () => {
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [removingItem, setRemovingItem] = useState(null);
  const userId = localStorage.getItem('userId');

  const fetchCart = async () => {
    try {
      setLoading(true);
      const res = await fetch(`http://localhost:5000/api/cart/${userId}`);
      if (!res.ok) {
        throw new Error('Failed to fetch cart');
      }
      const data = await res.json();
      setCart(data.items || []);

      // calculate total
      const t = data.items.reduce((acc, item) => acc + (item.itemId?.price || 0) * item.quantity, 0);
      setTotal(t);
    } catch (err) {
      console.error('Error fetching cart:', err);
      setCart([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  };

  const removeItem = async (itemId) => {
    try {
      setRemovingItem(itemId);
      const res = await fetch(`http://localhost:5000/api/cart/${userId}/remove`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ itemId })
      });

      if (!res.ok) {
        throw new Error('Failed to remove item');
      }

      fetchCart(); // reload cart
    } catch (err) {
      console.error('Error removing item:', err);
      alert('Failed to remove item from cart');
    } finally {
      setRemovingItem(null);
    }
  };

  useEffect(() => {
    if (userId) {
      fetchCart();
    }
  }, [userId]);

  if (!userId) return (
    <div style={{ 
      textAlign: 'center', 
      padding: '40px',
      color: '#6c757d'
    }}>
      <p>Please log in to view your cart.</p>
    </div>
  );

  if (loading) return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      height: '200px',
      fontSize: '18px',
      color: '#6c757d'
    }}>
      <div>🔄 Loading cart...</div>
    </div>
  );

  return (
    <div>
      <h2 style={{ 
        color: '#2c3e50', 
        marginBottom: '24px',
        fontSize: '24px',
        fontWeight: '600'
      }}>
        🛒 Your Cart
      </h2>

      {cart.length === 0 ? (
        <div style={{ 
          textAlign: 'center', 
          padding: '60px 20px',
          backgroundColor: '#f8f9fa',
          borderRadius: '12px',
          border: '2px dashed #dee2e6'
        }}>
          <div style={{ fontSize: '48px', marginBottom: '20px' }}>🛒</div>
          <h3 style={{ 
            color: '#6c757d', 
            marginBottom: '10px',
            fontSize: '20px'
          }}>
            Your cart is empty
          </h3>
          <p style={{ 
            color: '#adb5bd', 
            fontSize: '16px'
          }}>
            Add some items to get started!
          </p>
        </div>
      ) : (
        <>
          <div style={{ marginBottom: '30px' }}>
            {cart.map((c, idx) => (
              <div key={idx} style={{ 
                marginBottom: '15px', 
                padding: '20px', 
                border: '1px solid #e9ecef', 
                borderRadius: '12px',
                backgroundColor: 'white',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)'
              }}>
                <div>
                  <h4 style={{ 
                    margin: '0 0 8px 0', 
                    color: '#2c3e50',
                    fontSize: '18px',
                    fontWeight: '600'
                  }}>
                    {c.itemId?.name || 'Unknown Item'}
                  </h4>
                  <div style={{ color: '#6c757d', fontSize: '16px' }}>
                    <span style={{ color: '#27ae60', fontWeight: 'bold' }}>
                      ₹{c.itemId?.price || 0}
                    </span>
                    {' '}× {c.quantity}
                  </div>
                </div>
                <button
                  onClick={() => removeItem(c.itemId?._id)}
                  disabled={removingItem === c.itemId?._id}
                  style={{
                    padding: '8px 16px',
                    backgroundColor: removingItem === c.itemId?._id ? '#bdc3c7' : '#e74c3c',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: removingItem === c.itemId?._id ? 'not-allowed' : 'pointer',
                    fontSize: '14px',
                    fontWeight: '500',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseOver={(e) => {
                    if (removingItem !== c.itemId?._id) {
                      e.target.style.backgroundColor = '#c0392b';
                      e.target.style.transform = 'translateY(-2px)';
                    }
                  }}
                  onMouseOut={(e) => {
                    if (removingItem !== c.itemId?._id) {
                      e.target.style.backgroundColor = '#e74c3c';
                      e.target.style.transform = 'translateY(0)';
                    }
                  }}
                >
                  {removingItem === c.itemId?._id ? '⏳ Removing...' : '🗑️ Remove'}
                </button>
              </div>
            ))}
          </div>

          <div style={{ 
            padding: '24px', 
            backgroundColor: '#f8f9fa', 
            borderRadius: '12px',
            border: '1px solid #e9ecef',
            textAlign: 'right'
          }}>
            <h3 style={{ 
              margin: '0 0 15px 0',
              color: '#2c3e50',
              fontSize: '20px',
              fontWeight: '600'
            }}>
              Total: <span style={{ color: '#27ae60' }}>₹{total}</span>
            </h3>
            <button 
              style={{
                padding: '12px 24px',
                backgroundColor: '#27ae60',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '16px',
                fontWeight: '500',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 8px rgba(39, 174, 96, 0.3)'
              }}
              onMouseOver={(e) => {
                e.target.style.backgroundColor = '#229954';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseOut={(e) => {
                e.target.style.backgroundColor = '#27ae60';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              💳 Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default CartScreen;
