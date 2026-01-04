const Poll = require('../models/Poll');
const PollQuestion = require('../models/PollQuestion');
const PollChoice = require('../models/PollChoice');
const PollResponse = require('../models/PollResponse');

const listPolls = async (_req, res, next) => {
  try {
    const polls = await Poll.find();
    return res.json(polls);
  } catch (err) {
    return next(err);
  }
};

const getPoll = async (req, res, next) => {
  try {
    const poll = await Poll.findById(req.params.id);
    if (!poll) {
      return res.status(404).json({ error: 'PollNotFound' });
    }
    return res.json(poll);
  } catch (err) {
    return next(err);
  }
};

const createPoll = async (req, res, next) => {
  try {
    const poll = await Poll.create(req.validated.body);
    return res.status(201).json(poll);
  } catch (err) {
    return next(err);
  }
};

const createPollQuestion = async (req, res, next) => {
  try {
    const question = await PollQuestion.create(req.validated.body);
    return res.status(201).json(question);
  } catch (err) {
    return next(err);
  }
};

const createPollChoice = async (req, res, next) => {
  try {
    const choice = await PollChoice.create(req.validated.body);
    return res.status(201).json(choice);
  } catch (err) {
    return next(err);
  }
};

const createPollResponse = async (req, res, next) => {
  try {
    const response = await PollResponse.create(req.validated.body);
    return res.status(201).json(response);
  } catch (err) {
    return next(err);
  }
};

module.exports = {
  listPolls,
  getPoll,
  createPoll,
  createPollQuestion,
  createPollChoice,
  createPollResponse,
};
