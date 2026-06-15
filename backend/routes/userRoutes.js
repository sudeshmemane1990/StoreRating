const express = require('express');
const { addUser, getUsers } = require('../controller/authController');
const protect = require('../middleware/authMiddleware');
const authorize = require('../middleware/roleMiddleware');

const router = express.Router();

router.post('/', protect, authorize('Admin'), addUser);
router.get('/', protect, authorize('Admin'), getUsers);

module.exports = router;
