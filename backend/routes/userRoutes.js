const express = require('express');
const router = express.Router();
const { signupUser, loginUser, getAllUsers } = require('../controller/userController');

// Routes
router.post('/', signupUser);         // POST /api/users
router.post('/login', loginUser);     // POST /api/users/login
router.get('/', getAllUsers);         // GET /api/users

module.exports = router;
