 const Item = require("../models/item");


// GET all items
const getAllItems = async (req, res) => {
  try {
    const items = await Item.find();
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch items' });
  }
};

// POST new item
const addItem = async (req, res) => {
  const { name, price, description, image } = req.body;

  try {
    const item = new Item({ name, price, description, image });
    await item.save();
    res.status(201).json({ message: 'Item added', item });
  } catch (err) {
    res.status(500).json({ message: 'Failed to add item' });
  }
};

module.exports = {
  getAllItems,
  addItem
};
