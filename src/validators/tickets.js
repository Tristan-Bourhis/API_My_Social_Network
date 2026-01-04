const { z } = require('zod');
const { objectId } = require('./common');

const ticketTypeCreate = z.object({
  body: z.object({
    eventId: objectId,
    name: z.string().min(1),
    price: z.number().min(0),
    quantity: z.number().int().min(1),
  }),
});

const ticketPurchaseCreate = z.object({
  body: z.object({
    ticketTypeId: objectId,
    eventId: objectId,
    buyerFirstName: z.string().min(1),
    buyerLastName: z.string().min(1),
    buyerEmail: z.string().email(),
    buyerAddress: z.string().min(1),
    purchasedAt: z.string().datetime(),
  }),
});

module.exports = { ticketTypeCreate, ticketPurchaseCreate };
