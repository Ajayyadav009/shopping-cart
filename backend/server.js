const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const userRoutes = require('./routes/userRoutes');
 const itemRoutes = require("./routes/itemsRoutes");
 const cartRoutes = require("./routes/cartRoutes");


app.use('/api/users', userRoutes);
app.use('/api/items', itemRoutes);
app.use("/api/cart", cartRoutes);


// DB connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => {
  console.log('MongoDB connected');
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
})
.catch(err => console.error('Mongo error:', err));
