const { z } = require('zod');
const { objectId } = require('./common');

const albumCreate = z.object({
  body: z.object({
    eventId: objectId,
    title: z.string().min(1).optional(),
  }),
});

module.exports = { albumCreate };
