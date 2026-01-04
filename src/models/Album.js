const mongoose = require('mongoose');

const albumSchema = new mongoose.Schema(
  {
    eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
    title: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Album', albumSchema);
