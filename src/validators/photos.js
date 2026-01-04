const { z } = require('zod');
const { objectId } = require('./common');

const photoCreate = z.object({
  body: z.object({
    albumId: objectId,
    eventId: objectId,
    postedBy: objectId,
    url: z.string().url(),
    caption: z.string().optional(),
  }),
});

const photoCommentCreate = z.object({
  body: z.object({
    photoId: objectId,
    authorId: objectId,
    content: z.string().min(1),
  }),
});

module.exports = { photoCreate, photoCommentCreate };
