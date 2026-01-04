const { z } = require('zod');
const { objectId } = require('./common');

const threadCreate = z.object({
  body: z
    .object({
      title: z.string().min(1).optional(),
      groupId: objectId.optional(),
      eventId: objectId.optional(),
    })
    .refine((data) => (data.groupId || data.eventId) && !(data.groupId && data.eventId), {
      message: 'Provide either groupId or eventId, not both',
    }),
});

module.exports = { threadCreate };
