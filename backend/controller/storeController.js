const Store = require('../model/Store');
const Rating = require('../model/Rating');

// Admin: Add new store
exports.addStore = async (req, res) => {
  try {
    const { name, email, address, owner } = req.body;
    const store = await Store.create({ name, email, address, owner });
    res.status(201).json(store);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all stores with search
exports.getStores = async (req, res) => {
  try {
    const { name, address } = req.query;
    const filter = {};
    if (name) filter.name = new RegExp(name, 'i');
    if (address) filter.address = new RegExp(address, 'i');

    const stores = await Store.find(filter).populate('ratings');
    res.json(stores);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
