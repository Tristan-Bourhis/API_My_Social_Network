const { z } = require('zod');

const objectId = z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId');

const idParam = z.object({
  params: z.object({ id: objectId }),
  body: z.any().optional(),
  query: z.any().optional(),
});

module.exports = { objectId, idParam };
