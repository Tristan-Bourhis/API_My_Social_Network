const { z } = require('zod');

const userCreate = z.object({
  body: z.object({
    firstName: z.string().min(1),
    lastName: z.string().min(1),
    email: z.string().email(),
    phone: z.string().min(3).optional(),
    avatarUrl: z.string().url().optional(),
  }),
});

const userUpdate = z.object({
  body: z.object({
    firstName: z.string().min(1).optional(),
    lastName: z.string().min(1).optional(),
    email: z.string().email().optional(),
    phone: z.string().min(3).optional(),
    avatarUrl: z.string().url().optional(),
  }),
});

module.exports = { userCreate, userUpdate };
