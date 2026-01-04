const express = require('express');
const { validate } = require('../middleware/validate');
const { idParam } = require('../validators/common');
const { photoCreate, photoCommentCreate } = require('../validators/photos');
const {
  listPhotos,
  getPhoto,
  createPhoto,
  deletePhoto,
  listPhotoComments,
  createPhotoComment,
} = require('../controllers/photos');

const router = express.Router();

router.get('/', listPhotos);
router.get('/comments/all', listPhotoComments);
router.post('/comments', validate(photoCommentCreate), createPhotoComment);
router.get('/:id', validate(idParam), getPhoto);
router.post('/', validate(photoCreate), createPhoto);
router.delete('/:id', validate(idParam), deletePhoto);

module.exports = router;
