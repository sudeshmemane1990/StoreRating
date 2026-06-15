const mongoose = require('mongoose');

const storeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String },
  address: { type: String, maxlength: 400 },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  ratings: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Rating' }]
}, { timestamps: true });

module.exports = mongoose.model('Store', storeSchema);
