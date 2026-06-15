const express = require('express');
const { submitRating, getStoreRatings } = require('../controllers/ratingController');
const protect = require('../middleware/authMiddleware');
const authorize = require('../middleware/roleMiddleware');

const router = express.Router();

router.post('/', protect, authorize('Normal'), submitRating);
router.get('/:storeId', protect, authorize('StoreOwner'), getStoreRatings);

module.exports = router;
