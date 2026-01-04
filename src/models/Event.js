const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    location: { type: String, required: true, trim: true },
    coverPhotoUrl: { type: String, trim: true },
    visibility: { type: String, required: true, enum: ['public', 'private'] },
    organizers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }],
    participants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    groupId: { type: mongoose.Schema.Types.ObjectId, ref: 'Group' },
    shareOnSocial: { type: Boolean, default: false },
    shoppingListEnabled: { type: Boolean, default: false },
    carpoolEnabled: { type: Boolean, default: false },
    ticketingEnabled: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Event', eventSchema);
