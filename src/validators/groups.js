const { z } = require('zod');
const { objectId } = require('./common');

const groupCreate = z.object({
  body: z.object({
    name: z.string().min(1),
    description: z.string().optional(),
    iconUrl: z.string().url().optional(),
    coverPhotoUrl: z.string().url().optional(),
    type: z.enum(['public', 'private', 'secret']),
    allowMemberPosts: z.boolean().optional(),
    allowMemberEvents: z.boolean().optional(),
    admins: z.array(objectId).min(1),
    members: z.array(objectId).optional(),
  }),
});

const groupUpdate = z.object({
  body: z.object({
    name: z.string().min(1).optional(),
    description: z.string().optional(),
    iconUrl: z.string().url().optional(),
    coverPhotoUrl: z.string().url().optional(),
    type: z.enum(['public', 'private', 'secret']).optional(),
    allowMemberPosts: z.boolean().optional(),
    allowMemberEvents: z.boolean().optional(),
    admins: z.array(objectId).min(1).optional(),
    members: z.array(objectId).optional(),
  }),
});

module.exports = { groupCreate, groupUpdate };
