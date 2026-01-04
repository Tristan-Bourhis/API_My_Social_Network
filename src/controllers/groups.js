const Group = require('../models/Group');

const listGroups = async (_req, res, next) => {
  try {
    const groups = await Group.find();
    return res.json(groups);
  } catch (err) {
    return next(err);
  }
};

const getGroup = async (req, res, next) => {
  try {
    const group = await Group.findById(req.params.id);
    if (!group) {
      return res.status(404).json({ error: 'GroupNotFound' });
    }
    return res.json(group);
  } catch (err) {
    return next(err);
  }
};

const createGroup = async (req, res, next) => {
  try {
    const group = await Group.create(req.validated.body);
    return res.status(201).json(group);
  } catch (err) {
    return next(err);
  }
};

const updateGroup = async (req, res, next) => {
  try {
    const group = await Group.findByIdAndUpdate(req.params.id, req.validated.body, {
      new: true,
      runValidators: true,
    });
    if (!group) {
      return res.status(404).json({ error: 'GroupNotFound' });
    }
    return res.json(group);
  } catch (err) {
    return next(err);
  }
};

const deleteGroup = async (req, res, next) => {
  try {
    const group = await Group.findByIdAndDelete(req.params.id);
    if (!group) {
      return res.status(404).json({ error: 'GroupNotFound' });
    }
    return res.status(204).send();
  } catch (err) {
    return next(err);
  }
};

module.exports = { listGroups, getGroup, createGroup, updateGroup, deleteGroup };
