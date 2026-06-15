const express = require('express');
const { signup, login, updatePassword } = require('../controller/authController');
const protect = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/signup', signup);
router.post('/login', login);
router.put('/update-password', protect, updatePassword);

module.exports = router;
