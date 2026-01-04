const express = require('express');
const { validate } = require('../middleware/validate');
const { idParam } = require('../validators/common');
const { albumCreate } = require('../validators/albums');
const { listAlbums, getAlbum, createAlbum, deleteAlbum } = require('../controllers/albums');

const router = express.Router();

router.get('/', listAlbums);
router.get('/:id', validate(idParam), getAlbum);
router.post('/', validate(albumCreate), createAlbum);
router.delete('/:id', validate(idParam), deleteAlbum);

module.exports = router;
