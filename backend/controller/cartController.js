const Cart = require('../models/cart');

// GET user's cart
const getCart = async (req, res) => {
  try {
    const { userId } = req.params;
    console.log('Fetching cart for userId:', userId);
    
    const cart = await Cart.findOne({ userId }).populate('items.itemId');
    if (!cart) {
      console.log('No cart found for userId:', userId);
      return res.json({ items: [] });
    }
    
    console.log('Cart found:', cart);
    res.json(cart);
  } catch (err) {
    console.error('Error fetching cart:', err);
    res.status(500).json({ message: 'Failed to fetch cart' });
  }
};

// POST add item
const addToCart = async (req, res) => {
  const { userId } = req.params;
  const { itemId, quantity } = req.body;

  console.log('Adding to cart:', { userId, itemId, quantity });

  try {
    let cart = await Cart.findOne({ userId });

    if (!cart) {
      console.log('Creating new cart for userId:', userId);
      cart = new Cart({ userId, items: [{ itemId, quantity }] });
    } else {
      console.log('Updating existing cart');
      const itemIndex = cart.items.findIndex(i => i.itemId.toString() === itemId);

      if (itemIndex > -1) {
        console.log('Item already exists, updating quantity');
        cart.items[itemIndex].quantity += quantity;
      } else {
        console.log('Adding new item to cart');
        cart.items.push({ itemId, quantity });
      }
    }

    await cart.save();
    console.log('Cart saved successfully');
    res.json({ message: 'Item added to cart', cart });
  } catch (err) {
    console.error('Error adding to cart:', err);
    res.status(500).json({ message: 'Failed to add to cart', error: err.message });
  }
};

// POST remove item
const removeFromCart = async (req, res) => {
  const { userId } = req.params;
  const { itemId } = req.body;

  console.log('Removing from cart:', { userId, itemId });

  try {
    const cart = await Cart.findOne({ userId });
    if (!cart) {
      console.log('Cart not found for userId:', userId);
      return res.status(404).json({ message: 'Cart not found' });
    }

    const initialLength = cart.items.length;
    cart.items = cart.items.filter(i => i.itemId.toString() !== itemId);
    
    if (cart.items.length === initialLength) {
      console.log('Item not found in cart');
      return res.status(404).json({ message: 'Item not found in cart' });
    }

    await cart.save();
    console.log('Item removed successfully');
    res.json({ message: 'Item removed', cart });
  } catch (err) {
    console.error('Error removing from cart:', err);
    res.status(500).json({ message: 'Failed to remove item', error: err.message });
  }
};

module.exports = {
  getCart,
  addToCart,
  removeFromCart
};
