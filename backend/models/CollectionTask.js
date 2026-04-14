const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  kebele_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Kebele', required: true },
  sub_city_id: { type: mongoose.Schema.Types.ObjectId, ref: 'SubCity', required: true },
  association_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Association', required: true },
  priority_score: { type: Number, required: true },
  status: { 
    type: String, 
    enum: ['PENDING','ASSIGNED','ACCEPTED','IN_PROGRESS','COMPLETED'], 
    default: 'PENDING' 
  }
}, { timestamps: true });

module.exports = mongoose.model('CollectionTask', taskSchema);