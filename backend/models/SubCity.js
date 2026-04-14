const mongoose = require('mongoose');

const subCitySchema = new mongoose.Schema({
  name: { type: String, required: true },
  city_id: { type: mongoose.Schema.Types.ObjectId, ref: 'City', required: true }
}, { timestamps: true });

module.exports = mongoose.model('SubCity', subCitySchema);