const Rating = require('../model/Rating');
const Store = require('../model/Store');

// Submit or update rating
exports.submitRating = async (req, res) => {
  try {
    const { storeId, value } = req.body;

    let rating = await Rating.findOne({ user: req.user.id, store: storeId });
    if (rating) {
      rating.value = value;
      await rating.save();
    } else {
      rating = await Rating.create({ user: req.user.id, store: storeId, value });
      await Store.findByIdAndUpdate(storeId, { $push: { ratings: rating._id } });
    }

    res.json({ message: 'Rating submitted', rating });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Store Owner: View ratings for their store
exports.getStoreRatings = async (req, res) => {
  try {
    const storeId = req.params.storeId;
    const ratings = await Rating.find({ store: storeId }).populate('user', 'name email');
    res.json(ratings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
