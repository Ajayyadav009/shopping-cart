# ShopCart - Full Stack E-commerce Application

A complete e-commerce application built with React frontend and Node.js backend with MongoDB database.

## 🚀 Features

- **User Authentication**: Signup, Login, and Logout functionality
- **Product Management**: Browse and add items to cart
- **Shopping Cart**: Add/remove items, view cart contents
- **Order Management**: Checkout process and order history
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Real-time API Integration**: All data stored in MongoDB database

## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v14 or higher)
- **npm** (v6 or higher)
- **MongoDB** (v4.4 or higher)
- **Git**

## 🛠️ Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd shopping-cart
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env
```

**Configure your `.env` file:**
```env
MONGO_URI=mongodb://localhost:27017/shopcart
PORT=5000
```

### 3. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install
```

### 4. Database Setup

```bash
# Navigate to backend directory
cd backend

# Seed the database with sample data
npm run setup
```

This command will:
- Create sample products in the database
- Create a default admin user (username: `admin`, password: `admin123`)

## 🚀 Running the Application

### Start Backend Server

```bash
# In backend directory
npm run dev
```

The backend server will start on `http://localhost:5000`

### Start Frontend Application

```bash
# In frontend directory
npm run dev
```

The frontend application will start on `http://localhost:5173`

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

#### 1. User Signup
- **URL**: `POST /users`
- **Description**: Register a new user
- **Body**:
```json
{
  "username": "string",
  "password": "string"
}
```
- **Response**:
```json
{
  "success": true,
  "message": "User created successfully",
  "userId": "user_id",
  "username": "username"
}
```

#### 2. User Login
- **URL**: `POST /users/login`
- **Description**: Authenticate user and get access token
- **Body**:
```json
{
  "username": "string",
  "password": "string"
}
```
- **Response**:
```json
{
  "success": true,
  "message": "Login successful",
  "token": "jwt_token",
  "userId": "user_id",
  "username": "username"
}
```

### Product Endpoints

#### 3. Get All Items
- **URL**: `GET /items`
- **Description**: Retrieve all available products
- **Response**:
```json
[
  {
    "_id": "item_id",
    "name": "Product Name",
    "price": 299
  }
]
```

### Cart Endpoints

#### 4. Get User Cart
- **URL**: `GET /cart/:userId`
- **Description**: Retrieve user's shopping cart
- **Response**:
```json
{
  "_id": "cart_id",
  "userId": "user_id",
  "items": [
    {
      "itemId": {
        "_id": "item_id",
        "name": "Product Name",
        "price": 299
      },
      "quantity": 1
    }
  ]
}
```

#### 5. Add Item to Cart
- **URL**: `POST /cart/:userId/add`
- **Description**: Add item to user's cart
- **Body**:
```json
{
  "itemId": "item_id",
  "quantity": 1
}
```
- **Response**:
```json
{
  "success": true,
  "message": "Item added to cart successfully"
}
```

#### 6. Remove Item from Cart
- **URL**: `POST /cart/:userId/remove`
- **Description**: Remove item from user's cart
- **Body**:
```json
{
  "itemId": "item_id"
}
```
- **Response**:
```json
{
  "success": true,
  "message": "Item removed from cart successfully"
}
```

## 📦 Postman Collection

### Import the Collection

1. Download the Postman collection file: `ShopCart_API.postman_collection.json`
2. Open Postman
3. Click "Import" and select the collection file
4. The collection will be imported with all endpoints pre-configured

### Environment Variables

Create a new environment in Postman with these variables:

```
BASE_URL: http://localhost:5000/api
USER_ID: (will be set after login)
TOKEN: (will be set after login)
USERNAME: (will be set after signup/login)
```

### Collection Structure

```
ShopCart API
├── Authentication
│   ├── User Signup
│   └── User Login
├── Products
│   └── Get All Items
└── Cart
    ├── Get User Cart
    ├── Add Item to Cart
    └── Remove Item from Cart
```

### Testing Workflow

1. **Start with Signup**: Use the signup endpoint to create a new user
2. **Login**: Use the login endpoint to get authentication token
3. **Set Environment Variables**: 
   - Set `USER_ID` from login response
   - Set `TOKEN` from login response
4. **Test Products**: Get all available items
5. **Test Cart Operations**: Add/remove items, view cart

## 🗄️ Database Schema

### User Collection
```javascript
{
  _id: ObjectId,
  username: String (unique),
  password: String (hashed),
  token: String,
  createdAt: Date
}
```

### Item Collection
```javascript
{
  _id: ObjectId,
  name: String,
  price: Number,
  createdAt: Date
}
```

### Cart Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  items: [
    {
      itemId: ObjectId (ref: Item),
      quantity: Number
    }
  ],
  createdAt: Date,
  updatedAt: Date
}
```

## 🔧 Development Commands

### Backend Commands
```bash
npm run dev          # Start development server with nodemon
npm start           # Start production server
npm run seed        # Seed database with sample data
npm run create-admin # Create admin user
npm run setup       # Run seed + create-admin
```

### Frontend Commands
```bash
npm run dev         # Start development server
npm run build       # Build for production
npm run preview     # Preview production build
```

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running: `mongod`
   - Check connection string in `.env` file

2. **Port Already in Use**
   - Change port in `.env` file
   - Kill process using the port: `lsof -ti:5000 | xargs kill -9`

3. **CORS Error**
   - Ensure backend is running on correct port
   - Check frontend API calls use correct URL

4. **Module Not Found**
   - Run `npm install` in both frontend and backend directories
   - Clear node_modules and reinstall if needed

### Debug Mode

Enable debug logging by setting environment variable:
```bash
DEBUG=* npm run dev
```

## 🔒 Security Considerations

- Passwords are hashed using bcrypt
- JWT tokens for authentication
- Input validation on all endpoints
- CORS configured for frontend domain
- Environment variables for sensitive data

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 🚀 Production Deployment

### Backend Deployment
1. Set production environment variables
2. Use PM2 or similar process manager
3. Configure reverse proxy (nginx)
4. Set up SSL certificate

### Frontend Deployment
1. Build the application: `npm run build`
2. Deploy to static hosting (Vercel, Netlify, etc.)
3. Configure environment variables

## 📞 Support

For issues and questions:
1. Check the troubleshooting section
2. Review API documentation
3. Test with Postman collection
4. Check console logs for errors

## 📄 License

This project is licensed under the MIT License.

---

**Happy Shopping! 🛒** 