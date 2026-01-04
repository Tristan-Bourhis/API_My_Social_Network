const express = require('express');
const { validate } = require('../middleware/validate');
const { ticketTypeCreate, ticketPurchaseCreate } = require('../validators/tickets');
const {
  listTicketTypes,
  createTicketType,
  listTicketPurchases,
  createTicketPurchase,
} = require('../controllers/tickets');

const router = express.Router();

router.get('/types', listTicketTypes);
router.post('/types', validate(ticketTypeCreate), createTicketType);
router.get('/purchases', listTicketPurchases);
router.post('/purchases', validate(ticketPurchaseCreate), createTicketPurchase);

module.exports = router;
