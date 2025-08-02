# Shopping Cart Application - Complete Setup Guide

## 🚀 Quick Start

This is a fully functional shopping cart application with user authentication, product management, and cart functionality.

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas)
- npm or yarn

## Step-by-Step Setup

### 1. Database Setup

Make sure MongoDB is running on your system. If you don't have MongoDB installed:

**Windows:**
- Download and install MongoDB Community Server from [mongodb.com](https://www.mongodb.com/try/download/community)
- Start MongoDB service

**macOS:**
```bash
brew install mongodb-community
brew services start mongodb-community
```

**Linux:**
```bash
sudo apt-get install mongodb
sudo systemctl start mongodb
```

### 2. Backend Setup

```bash
cd backend
npm install
```

### 3. Environment Configuration

Create a `.env` file in the backend directory:
```env
MONGO_URI=mongodb://localhost:27017/shoppingApp
PORT=5000
```

### 4. Database Initialization

```bash
cd backend
npm run setup
```

This will:
- Seed the database with sample products (Shirt, Paint, Apple, Orange, etc.)
- Create the admin user account

### 5. Frontend Setup

```bash
cd frontend
npm install
```

### 6. Start the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### 7. Access the Application

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## Features

### ✅ User Authentication
- **Signup**: Create new user accounts with validation
- **Login**: Secure login with token-based authentication
- **Logout**: Clear session and return to login

### ✅ Product Management
- **Product Listing**: View all available products with prices
- **Real-time Data**: Products loaded from MongoDB database
- **Fallback Data**: Works even if backend is unavailable

### ✅ Shopping Cart
- **Add to Cart**: Add products to user's cart
- **View Cart**: See all items in cart with quantities and totals
- **Remove Items**: Remove individual items from cart
- **Persistent Storage**: Cart data stored in MongoDB
- **Real-time Updates**: Cart updates immediately after actions

### ✅ Order Management
- **Checkout**: Process orders with cart validation
- **Order History**: View previous orders
- **Total Calculation**: Automatic price calculations

### ✅ User Experience
- **Responsive Design**: Works on desktop and mobile
- **Loading States**: Visual feedback during operations
- **Error Handling**: User-friendly error messages
- **Session Management**: Automatic login state persistence

## Demo Accounts

### Admin Account (Pre-created)
- **Username**: admin
- **Password**: admin123

### Create New Accounts
- Use the signup feature to create new user accounts
- Minimum 3 characters for username
- Minimum 6 characters for password

## API Endpoints

### Authentication
- `POST /api/users` - Create new user (signup)
- `POST /api/users/login` - User login
- `GET /api/users` - Get all users (admin only)

### Products
- `GET /api/items` - Get all products
- `POST /api/items` - Add new product (admin only)

### Cart
- `GET /api/cart/:userId` - Get user's cart
- `POST /api/cart/:userId/add` - Add item to cart
- `POST /api/cart/:userId/remove` - Remove item from cart

## Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  username: String (unique, required),
  password: String (required),
  token: String,
  cartId: ObjectId (reference to Cart),
  createdAt: Date
}
```

### Items Collection
```javascript
{
  _id: ObjectId,
  name: String (required),
  price: Number (required),
  description: String,
  image: String,
  createdAt: Date
}
```

### Cart Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (reference to User, unique),
  items: [{
    itemId: ObjectId (reference to Item),
    quantity: Number (default: 1)
  }],
  updatedAt: Date
}
```

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   ```
   Error: MongoDB connection failed
   ```
   **Solution**: Ensure MongoDB is running and MONGO_URI is correct

2. **Port Already in Use**
   ```
   Error: listen EADDRINUSE :::5000
   ```
   **Solution**: Change PORT in .env file or kill existing process

3. **CORS Errors**
   ```
   Access to fetch at 'http://localhost:5000' from origin 'http://localhost:5173' has been blocked by CORS policy
   ```
   **Solution**: Backend CORS is configured for development. Check if both servers are running.

4. **Module Not Found**
   ```
   Error: Cannot find module 'express'
   ```
   **Solution**: Run `npm install` in both frontend and backend directories

### Development Commands

```bash
# Backend
npm run dev          # Start with nodemon (auto-restart)
npm run seed         # Seed database with products
npm run create-admin # Create admin user
npm run setup        # Seed + create admin

# Frontend
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
```

## Production Deployment

### Backend (Node.js/Express)
- Deploy to Heroku, Railway, or any Node.js hosting
- Set environment variables for MONGO_URI
- Use MongoDB Atlas for database

### Frontend (React/Vite)
- Build with `npm run build`
- Deploy to Netlify, Vercel, or any static hosting
- Update API URLs to production backend

## Security Considerations

- Passwords are stored in plain text (use bcrypt in production)
- No input sanitization (add validation middleware)
- CORS is open for development (configure for production)
- No rate limiting (add rate limiting middleware)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is for educational purposes. 