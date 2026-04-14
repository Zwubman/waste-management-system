const mongoose = require('mongoose');

const kebeleSchema = new mongoose.Schema({
  name: { type: String, required: true },
  sub_city_id: { type: mongoose.Schema.Types.ObjectId, ref: 'SubCity', required: true },
  population: { type: Number, required: true },
  waste_rate_per_person: { type: Number, required: true },
  max_capacity_kg: { type: Number, required: true },
  last_collection_date: { type: Date },
  // Rules (ከዚህ በፊት በሌላ table የነበረው)
  rules: {
    kebele_type: { type: String, required: true }, // 'RESIDENTIAL', 'COMMERCIAL' ወዘተ
    threshold_percent: { type: Number, required: true },
    area_importance_weight: { type: Number, required: true }
  }
}, { timestamps: true });

module.exports = mongoose.model('Kebele', kebeleSchema);