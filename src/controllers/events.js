const Event = require('../models/Event');

const listEvents = async (_req, res, next) => {
  try {
    const events = await Event.find();
    return res.json(events);
  } catch (err) {
    return next(err);
  }
};

const getEvent = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ error: 'EventNotFound' });
    }
    return res.json(event);
  } catch (err) {
    return next(err);
  }
};

const createEvent = async (req, res, next) => {
  try {
    const data = {
      ...req.validated.body,
      startDate: new Date(req.validated.body.startDate),
      endDate: new Date(req.validated.body.endDate),
    };
    const event = await Event.create(data);
    return res.status(201).json(event);
  } catch (err) {
    return next(err);
  }
};

const updateEvent = async (req, res, next) => {
  try {
    const data = { ...req.validated.body };
    if (data.startDate) {
      data.startDate = new Date(data.startDate);
    }
    if (data.endDate) {
      data.endDate = new Date(data.endDate);
    }
    const event = await Event.findByIdAndUpdate(req.params.id, data, {
      new: true,
      runValidators: true,
    });
    if (!event) {
      return res.status(404).json({ error: 'EventNotFound' });
    }
    return res.json(event);
  } catch (err) {
    return next(err);
  }
};

const deleteEvent = async (req, res, next) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) {
      return res.status(404).json({ error: 'EventNotFound' });
    }
    return res.status(204).send();
  } catch (err) {
    return next(err);
  }
};

module.exports = { listEvents, getEvent, createEvent, updateEvent, deleteEvent };
