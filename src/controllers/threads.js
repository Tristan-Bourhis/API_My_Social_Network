const DiscussionThread = require('../models/DiscussionThread');

const listThreads = async (_req, res, next) => {
  try {
    const threads = await DiscussionThread.find();
    return res.json(threads);
  } catch (err) {
    return next(err);
  }
};

const getThread = async (req, res, next) => {
  try {
    const thread = await DiscussionThread.findById(req.params.id);
    if (!thread) {
      return res.status(404).json({ error: 'ThreadNotFound' });
    }
    return res.json(thread);
  } catch (err) {
    return next(err);
  }
};

const createThread = async (req, res, next) => {
  try {
    const thread = await DiscussionThread.create(req.validated.body);
    return res.status(201).json(thread);
  } catch (err) {
    return next(err);
  }
};

const deleteThread = async (req, res, next) => {
  try {
    const thread = await DiscussionThread.findByIdAndDelete(req.params.id);
    if (!thread) {
      return res.status(404).json({ error: 'ThreadNotFound' });
    }
    return res.status(204).send();
  } catch (err) {
    return next(err);
  }
};

module.exports = { listThreads, getThread, createThread, deleteThread };
