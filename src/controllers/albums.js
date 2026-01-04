const Album = require('../models/Album');

const listAlbums = async (_req, res, next) => {
  try {
    const albums = await Album.find();
    return res.json(albums);
  } catch (err) {
    return next(err);
  }
};

const getAlbum = async (req, res, next) => {
  try {
    const album = await Album.findById(req.params.id);
    if (!album) {
      return res.status(404).json({ error: 'AlbumNotFound' });
    }
    return res.json(album);
  } catch (err) {
    return next(err);
  }
};

const createAlbum = async (req, res, next) => {
  try {
    const album = await Album.create(req.validated.body);
    return res.status(201).json(album);
  } catch (err) {
    return next(err);
  }
};

const deleteAlbum = async (req, res, next) => {
  try {
    const album = await Album.findByIdAndDelete(req.params.id);
    if (!album) {
      return res.status(404).json({ error: 'AlbumNotFound' });
    }
    return res.status(204).send();
  } catch (err) {
    return next(err);
  }
};

module.exports = { listAlbums, getAlbum, createAlbum, deleteAlbum };
