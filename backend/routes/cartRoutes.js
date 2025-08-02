const express = require('express');
const router = express.Router();
const { getCart, addToCart, removeFromCart } = require('../controller/cartController');

router.get('/:userId', getCart);
router.post('/:userId/add', addToCart);
router.post('/:userId/remove', removeFromCart);

module.exports = router;
