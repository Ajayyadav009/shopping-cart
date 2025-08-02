import React, { useState, useEffect } from 'react';

const ItemList = () => {
  const [orders, setOrders] = useState([]);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cartLoading, setCartLoading] = useState(false);
  const userId = localStorage.getItem('userId');

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/api/items');
      if (!response.ok) {
        throw new Error('Failed to fetch items');
      }
      const data = await response.json();
      setItems(data);
    } catch (error) {
      console.error('Error fetching items:', error);
      // Fallback to hardcoded items if API fails
      setItems([
        { _id: 1, name: 'Shirt', price: 299 },
        { _id: 2, name: 'Paint', price: 499 },
        { _id: 3, name: 'Apple', price: 50 },
        { _id: 4, name: 'Orange', price: 40 },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async (item) => {
    if (!userId) {
      alert('Please log in to add items to cart');
      return;
    }

    try {
      setCartLoading(true);
      const response = await fetch(`http://localhost:5000/api/cart/${userId}/add`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ itemId: item._id, quantity: 1 }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to add item to cart');
      }

      const result = await response.json();
      alert('Item added to cart successfully!');
    } catch (error) {
      console.error('Error adding to cart:', error);
      alert(error.message || 'Failed to add item to cart');
    } finally {
      setCartLoading(false);
    }
  };

  const handleViewCart = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/cart/${userId}`);
      if (!response.ok) {
        throw new Error('Failed to fetch cart');
      }
      
      const cartData = await response.json();
      if (!cartData.items || cartData.items.length === 0) {
        window.alert('Cart is empty.');
        return;
      }

      const cartDetails = cartData.items
        .map((item, index) => `CartItem ${index + 1} -> cart_id: ${cartData._id}, item_id: ${item.itemId._id}`)
        .join('\n');

      window.alert(cartDetails);
    } catch (error) {
      console.error('Error fetching cart:', error);
      window.alert('Failed to fetch cart details');
    }
  };

  const handleViewOrders = () => {
    if (orders.length === 0) {
      window.alert('No orders yet.');
      return;
    }

    const orderDetails = orders
      .map((order, index) => `Order ${index + 1} -> id: ${order.orderId}`)
      .join('\n');

    window.alert(orderDetails);
  };

  const handleCheckout = async () => {
    if (!userId) {
      alert('Please log in to checkout');
      return;
    }

    try {
      // First check if cart has items
      const cartResponse = await fetch(`http://localhost:5000/api/cart/${userId}`);
      if (!cartResponse.ok) {
        throw new Error('Failed to fetch cart');
      }
      
      const cartData = await cartResponse.json();
      if (!cartData.items || cartData.items.length === 0) {
        window.alert('Cart is empty. Add items before checkout.');
        return;
      }

      // Create order
      const newOrder = {
        orderId: Date.now(),
        items: cartData.items,
        total: cartData.items.reduce((acc, item) => acc + (item.itemId?.price || 0) * item.quantity, 0)
      };

      setOrders((prevOrders) => [...prevOrders, newOrder]);
      
      // Show success message and return to list items screen
      window.alert('Order successful!');
    } catch (error) {
      console.error('Error during checkout:', error);
      alert('Failed to process checkout');
    }
  };

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '200px',
        fontSize: '18px',
        color: '#6c757d'
      }}>
        <div>🔄 Loading items...</div>
      </div>
    );
  }

  return (
    <div>
      {/* Action Buttons at the top - Point 3 */}
      <div style={{ 
        marginBottom: '30px',
        padding: '20px',
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)',
        border: '1px solid #e9ecef'
      }}>
        <div style={{ 
          display: 'flex', 
          gap: '15px',
          flexWrap: 'wrap',
          justifyContent: 'center'
        }}>
          <button 
            onClick={handleCheckout}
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
            💳 Checkout
          </button>
          
          <button 
            onClick={handleViewCart}
            style={{
              padding: '12px 24px',
              backgroundColor: '#3498db',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: '500',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 8px rgba(52, 152, 219, 0.3)'
            }}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = '#2980b9';
              e.target.style.transform = 'translateY(-2px)';
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = '#3498db';
              e.target.style.transform = 'translateY(0)';
            }}
          >
            🛒 Cart
          </button>
          
          <button 
            onClick={handleViewOrders}
            style={{
              padding: '12px 24px',
              backgroundColor: '#f39c12',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: '500',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 8px rgba(243, 156, 18, 0.3)'
            }}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = '#e67e22';
              e.target.style.transform = 'translateY(-2px)';
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = '#f39c12';
              e.target.style.transform = 'translateY(0)';
            }}
          >
            📋 Order History
          </button>
        </div>
      </div>

      {/* Products Section */}
      <div style={{ 
        backgroundColor: 'white',
        borderRadius: '8px',
        padding: '30px',
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)',
        border: '1px solid #e9ecef'
      }}>
        <h2 style={{ 
          color: '#2c3e50', 
          marginBottom: '24px',
          fontSize: '24px',
          fontWeight: '600',
          textAlign: 'center'
        }}>
          🛍️ Available Items
        </h2>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
          gap: '20px'
        }}>
          {items.map((item) => (
            <div key={item._id} style={{ 
              border: '1px solid #e9ecef',
              borderRadius: '8px',
              padding: '20px',
              backgroundColor: 'white',
              boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => {
              e.target.style.transform = 'translateY(-4px)';
              e.target.style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.1)';
            }}
            onMouseOut={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.05)';
            }}
            >
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                marginBottom: '15px'
              }}>
                <h3 style={{ 
                  margin: '0', 
                  color: '#2c3e50',
                  fontSize: '18px',
                  fontWeight: '600'
                }}>
                  {item.name}
                </h3>
                <span style={{ 
                  color: '#27ae60',
                  fontSize: '20px',
                  fontWeight: 'bold'
                }}>
                  ₹{item.price}
                </span>
              </div>
              
              <button 
                onClick={() => handleAddToCart(item)}
                disabled={cartLoading}
                style={{ 
                  width: '100%',
                  padding: '12px',
                  backgroundColor: cartLoading ? '#bdc3c7' : '#3498db',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: cartLoading ? 'not-allowed' : 'pointer',
                  fontSize: '16px',
                  fontWeight: '500',
                  transition: 'all 0.3s ease',
                  boxShadow: cartLoading ? 'none' : '0 4px 8px rgba(52, 152, 219, 0.3)'
                }}
                onMouseOver={(e) => {
                  if (!cartLoading) {
                    e.target.style.backgroundColor = '#2980b9';
                    e.target.style.transform = 'translateY(-2px)';
                  }
                }}
                onMouseOut={(e) => {
                  if (!cartLoading) {
                    e.target.style.backgroundColor = '#3498db';
                    e.target.style.transform = 'translateY(0)';
                  }
                }}
              >
                {cartLoading ? '⏳ Adding...' : '🛒 Add to Cart'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ItemList;
