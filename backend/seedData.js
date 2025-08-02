const mongoose = require('mongoose');
const Item = require('./models/item');
require('dotenv').config();

const sampleItems = [
  { name: 'Shirt', price: 299, description: 'Cotton casual shirt' },
  { name: 'Paint', price: 499, description: 'Acrylic paint set' },
  { name: 'Apple', price: 50, description: 'Fresh red apple' },
  { name: 'Orange', price: 40, description: 'Sweet orange' },
  { name: 'Mango', price: 80, description: 'Ripe mango' },
  { name: 'Banana', price: 30, description: 'Yellow banana' },
  { name: 'Laptop', price: 50000, description: 'High-performance laptop' },
  { name: 'Mouse', price: 500, description: 'Wireless mouse' },
  { name: 'Keyboard', price: 1500, description: 'Mechanical keyboard' },
  { name: 'Monitor', price: 8000, description: '24-inch monitor' }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    // Clear existing items
    await Item.deleteMany({});
    console.log('Cleared existing items');

    // Insert sample items
    const items = await Item.insertMany(sampleItems);
    console.log(`Inserted ${items.length} items`);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase(); 