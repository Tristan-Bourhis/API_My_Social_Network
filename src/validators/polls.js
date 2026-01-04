const { z } = require('zod');
const { objectId } = require('./common');

const pollCreate = z.object({
  body: z.object({
    eventId: objectId,
    title: z.string().min(1),
    createdBy: objectId,
  }),
});

const pollQuestionCreate = z.object({
  body: z.object({
    pollId: objectId,
    text: z.string().min(1),
  }),
});

const pollChoiceCreate = z.object({
  body: z.object({
    questionId: objectId,
    label: z.string().min(1),
  }),
});

const pollResponseCreate = z.object({
  body: z.object({
    questionId: objectId,
    participantId: objectId,
    choiceId: objectId,
  }),
});

module.exports = { pollCreate, pollQuestionCreate, pollChoiceCreate, pollResponseCreate };
