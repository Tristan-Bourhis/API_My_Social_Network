const { z } = require('zod');
const { objectId } = require('./common');

const shoppingItemCreate = z.object({
  body: z.object({
    eventId: objectId,
    userId: objectId,
    name: z.string().min(1),
    quantity: z.number().int().min(1),
    arrivalTime: z.string().datetime(),
  }),
});

module.exports = { shoppingItemCreate };
