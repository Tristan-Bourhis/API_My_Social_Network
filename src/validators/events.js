const { z } = require('zod');
const { objectId } = require('./common');

const eventCreate = z.object({
  body: z.object({
    name: z.string().min(1),
    description: z.string().optional(),
    startDate: z.string().datetime(),
    endDate: z.string().datetime(),
    location: z.string().min(1),
    coverPhotoUrl: z.string().url().optional(),
    visibility: z.enum(['public', 'private']),
    organizers: z.array(objectId).min(1),
    participants: z.array(objectId).optional(),
    groupId: objectId.optional(),
    shareOnSocial: z.boolean().optional(),
    shoppingListEnabled: z.boolean().optional(),
    carpoolEnabled: z.boolean().optional(),
    ticketingEnabled: z.boolean().optional(),
  }),
});

const eventUpdate = z.object({
  body: z.object({
    name: z.string().min(1).optional(),
    description: z.string().optional(),
    startDate: z.string().datetime().optional(),
    endDate: z.string().datetime().optional(),
    location: z.string().min(1).optional(),
    coverPhotoUrl: z.string().url().optional(),
    visibility: z.enum(['public', 'private']).optional(),
    organizers: z.array(objectId).min(1).optional(),
    participants: z.array(objectId).optional(),
    groupId: objectId.optional(),
    shareOnSocial: z.boolean().optional(),
    shoppingListEnabled: z.boolean().optional(),
    carpoolEnabled: z.boolean().optional(),
    ticketingEnabled: z.boolean().optional(),
  }),
});

module.exports = { eventCreate, eventUpdate };
