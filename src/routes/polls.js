const express = require('express');
const { validate } = require('../middleware/validate');
const { idParam } = require('../validators/common');
const {
  pollCreate,
  pollQuestionCreate,
  pollChoiceCreate,
  pollResponseCreate,
} = require('../validators/polls');
const {
  listPolls,
  getPoll,
  createPoll,
  createPollQuestion,
  createPollChoice,
  createPollResponse,
} = require('../controllers/polls');

const router = express.Router();

router.get('/', listPolls);
router.get('/:id', validate(idParam), getPoll);
router.post('/', validate(pollCreate), createPoll);
router.post('/questions', validate(pollQuestionCreate), createPollQuestion);
router.post('/choices', validate(pollChoiceCreate), createPollChoice);
router.post('/responses', validate(pollResponseCreate), createPollResponse);

module.exports = router;
