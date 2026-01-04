const { z } = require('zod');
const { objectId } = require('./common');

const carpoolCreate = z.object({
  body: z.object({
    eventId: objectId,
    driverId: objectId,
    departurePlace: z.string().min(1),
    departureTime: z.string().datetime(),
    price: z.number().min(0),
    availableSeats: z.number().int().min(1),
    maxDetourMinutes: z.number().int().min(0),
  }),
});

module.exports = { carpoolCreate };
