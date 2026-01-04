const Message = require('../models/Message');

const listMessages = async (_req, res, next) => {
  try {
    const messages = await Message.find();
    return res.json(messages);
  } catch (err) {
    return next(err);
  }
};

const getMessage = async (req, res, next) => {
  try {
    const message = await Message.findById(req.params.id);
    if (!message) {
      return res.status(404).json({ error: 'MessageNotFound' });
    }
    return res.json(message);
  } catch (err) {
    return next(err);
  }
};

const createMessage = async (req, res, next) => {
  try {
    const message = await Message.create(req.validated.body);
    return res.status(201).json(message);
  } catch (err) {
    return next(err);
  }
};

const deleteMessage = async (req, res, next) => {
  try {
    const message = await Message.findByIdAndDelete(req.params.id);
    if (!message) {
      return res.status(404).json({ error: 'MessageNotFound' });
    }
    return res.status(204).send();
  } catch (err) {
    return next(err);
  }
};

module.exports = { listMessages, getMessage, createMessage, deleteMessage };
