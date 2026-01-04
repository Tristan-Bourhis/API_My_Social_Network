const express = require('express');
const { validate } = require('../middleware/validate');
const { idParam } = require('../validators/common');
const { messageCreate } = require('../validators/messages');
const { listMessages, getMessage, createMessage, deleteMessage } = require('../controllers/messages');

const router = express.Router();

router.get('/', listMessages);
router.get('/:id', validate(idParam), getMessage);
router.post('/', validate(messageCreate), createMessage);
router.delete('/:id', validate(idParam), deleteMessage);

module.exports = router;
