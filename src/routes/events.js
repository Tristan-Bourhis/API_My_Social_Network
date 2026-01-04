const express = require('express');
const { validate } = require('../middleware/validate');
const { idParam } = require('../validators/common');
const { eventCreate, eventUpdate } = require('../validators/events');
const { listEvents, getEvent, createEvent, updateEvent, deleteEvent } = require('../controllers/events');

const router = express.Router();

router.get('/', listEvents);
router.get('/:id', validate(idParam), getEvent);
router.post('/', validate(eventCreate), createEvent);
router.put('/:id', validate(idParam), validate(eventUpdate), updateEvent);
router.delete('/:id', validate(idParam), deleteEvent);

module.exports = router;
