const express = require('express');

const users = require('./users');
const groups = require('./groups');
const events = require('./events');
const threads = require('./threads');
const messages = require('./messages');
const albums = require('./albums');
const photos = require('./photos');
const polls = require('./polls');
const tickets = require('./tickets');
const shopping = require('./shopping');
const carpool = require('./carpool');

const router = express.Router();

router.use('/users', users);
router.use('/groups', groups);
router.use('/events', events);
router.use('/threads', threads);
router.use('/messages', messages);
router.use('/albums', albums);
router.use('/photos', photos);
router.use('/polls', polls);
router.use('/tickets', tickets);
router.use('/shopping-items', shopping);
router.use('/carpool-rides', carpool);

module.exports = router;
