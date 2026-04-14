const mongoose = require('mongoose');

const associationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  sub_city_id: { type: mongoose.Schema.Types.ObjectId, ref: 'SubCity', required: true },
  truck_count: { type: Number, default: 0 },
  worker_count: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Association', associationSchema);