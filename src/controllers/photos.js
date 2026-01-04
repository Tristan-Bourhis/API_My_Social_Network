const Photo = require('../models/Photo');
const PhotoComment = require('../models/PhotoComment');

const listPhotos = async (_req, res, next) => {
  try {
    const photos = await Photo.find();
    return res.json(photos);
  } catch (err) {
    return next(err);
  }
};

const getPhoto = async (req, res, next) => {
  try {
    const photo = await Photo.findById(req.params.id);
    if (!photo) {
      return res.status(404).json({ error: 'PhotoNotFound' });
    }
    return res.json(photo);
  } catch (err) {
    return next(err);
  }
};

const createPhoto = async (req, res, next) => {
  try {
    const photo = await Photo.create(req.validated.body);
    return res.status(201).json(photo);
  } catch (err) {
    return next(err);
  }
};

const deletePhoto = async (req, res, next) => {
  try {
    const photo = await Photo.findByIdAndDelete(req.params.id);
    if (!photo) {
      return res.status(404).json({ error: 'PhotoNotFound' });
    }
    return res.status(204).send();
  } catch (err) {
    return next(err);
  }
};

const listPhotoComments = async (_req, res, next) => {
  try {
    const comments = await PhotoComment.find();
    return res.json(comments);
  } catch (err) {
    return next(err);
  }
};

const createPhotoComment = async (req, res, next) => {
  try {
    const comment = await PhotoComment.create(req.validated.body);
    return res.status(201).json(comment);
  } catch (err) {
    return next(err);
  }
};

module.exports = {
  listPhotos,
  getPhoto,
  createPhoto,
  deletePhoto,
  listPhotoComments,
  createPhotoComment,
};
