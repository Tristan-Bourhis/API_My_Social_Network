const mongoose = require('mongoose');

const photoSchema = new mongoose.Schema(
  {
    albumId: { type: mongoose.Schema.Types.ObjectId, ref: 'Album', required: true },
    eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
    postedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    url: { type: String, required: true, trim: true },
    caption: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Photo', photoSchema);
