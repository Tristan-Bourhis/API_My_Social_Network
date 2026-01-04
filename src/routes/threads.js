const express = require('express');
const { validate } = require('../middleware/validate');
const { idParam } = require('../validators/common');
const { threadCreate } = require('../validators/threads');
const { listThreads, getThread, createThread, deleteThread } = require('../controllers/threads');

const router = express.Router();

router.get('/', listThreads);
router.get('/:id', validate(idParam), getThread);
router.post('/', validate(threadCreate), createThread);
router.delete('/:id', validate(idParam), deleteThread);

module.exports = router;
