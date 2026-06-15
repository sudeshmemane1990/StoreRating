const User = require('../model/User');

// Admin: Add new user
exports.addUser = async (req, res) => {
  try {
    const { name, email, address, password, role } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, address, password: hashedPassword, role });
    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Admin: Get all users with filters
exports.getUsers = async (req, res) => {
  try {
    const { name, email, address, role } = req.query;
    const filter = {};
    if (name) filter.name = new RegExp(name, 'i');
    if (email) filter.email = new RegExp(email, 'i');
    if (address) filter.address = new RegExp(address, 'i');
    if (role) filter.role = role;

    const users = await User.find(filter);
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
