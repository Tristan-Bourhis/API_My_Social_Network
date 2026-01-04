const mongoose = require('mongoose');

const ticketPurchaseSchema = new mongoose.Schema(
  {
    ticketTypeId: { type: mongoose.Schema.Types.ObjectId, ref: 'TicketType', required: true },
    eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
    buyerFirstName: { type: String, required: true, trim: true },
    buyerLastName: { type: String, required: true, trim: true },
    buyerEmail: { type: String, required: true, trim: true, lowercase: true },
    buyerAddress: { type: String, required: true, trim: true },
    purchasedAt: { type: Date, required: true },
  },
  { timestamps: true }
);

ticketPurchaseSchema.index({ eventId: 1, buyerEmail: 1 }, { unique: true });

module.exports = mongoose.model('TicketPurchase', ticketPurchaseSchema);
