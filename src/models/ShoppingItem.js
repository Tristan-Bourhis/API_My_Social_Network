const mongoose = require('mongoose');

const shoppingItemSchema = new mongoose.Schema(
  {
    eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true, trim: true },
    quantity: { type: Number, required: true, min: 1 },
    arrivalTime: { type: Date, required: true },
  },
  { timestamps: true }
);

shoppingItemSchema.index({ eventId: 1, name: 1 }, { unique: true });

module.exports = mongoose.model('ShoppingItem', shoppingItemSchema);
