const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  first_name: { type: String, required: true },
  last_name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password_hash: { type: String, required: true },
  phone_number: { type: String },
  role: { 
    type: String, 
    enum: ['CITY_ADMIN', 'SUB_CITY_ADMIN', 'ASSOCIATION_LEADER', 'CITIZEN'], 
    required: true 
  },
  // እንደ ሚናቸው (Role) የሚሞሉ መረጃዎች
  city_id: { type: mongoose.Schema.Types.ObjectId, ref: 'City' },
  sub_city_id: { type: mongoose.Schema.Types.ObjectId, ref: 'SubCity' },
  association_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Association' },
  kebele_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Kebele' }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);