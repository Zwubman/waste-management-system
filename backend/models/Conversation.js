const mongoose = require('mongoose');

const conversationSchema = new mongoose.Schema({
  type: { type: String, enum: ['support', 'resource'], required: true },
  created_by_user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  created_by_role: { type: String, required: true },
  target_role: { type: String, required: true },
  status: { type: String, enum: ['open', 'closed'], default: 'open' },
  // መልዕክቶችን እዚሁ ውስጥ መያዝ (Embedding) ለፈጣን ንባብ ይመረጣል
  messages: [{
    sender_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    sender_role: String,
    message: String,
    created_at: { type: Date, default: Date.now }
  }]
}, { timestamps: true });

module.exports = mongoose.model('Conversation', conversationSchema);