const express = require('express');
const { addStore, getStores } = require('../controller/storeController');
                                         
const protect = require('../middleware/authMiddleware');
const authorize = require('../middleware/roleMiddleware');

const router = express.Router();

router.post('/', protect, authorize('Admin'), addStore);
router.get('/', protect, authorize('Admin'), getStores);

module.exports = router;
