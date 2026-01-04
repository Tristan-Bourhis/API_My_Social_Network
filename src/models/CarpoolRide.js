const mongoose = require('mongoose');

const carpoolRideSchema = new mongoose.Schema(
  {
    eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
    driverId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    departurePlace: { type: String, required: true, trim: true },
    departureTime: { type: Date, required: true },
    price: { type: Number, required: true, min: 0 },
    availableSeats: { type: Number, required: true, min: 1 },
    maxDetourMinutes: { type: Number, required: true, min: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('CarpoolRide', carpoolRideSchema);
