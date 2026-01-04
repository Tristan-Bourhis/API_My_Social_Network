const { z } = require('zod');
const { objectId } = require('./common');

const messageCreate = z.object({
  body: z.object({
    threadId: objectId,
    authorId: objectId,
    content: z.string().min(1),
    parentMessageId: objectId.optional(),
  }),
});

module.exports = { messageCreate };
