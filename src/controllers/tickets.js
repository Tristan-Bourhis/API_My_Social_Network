const TicketType = require('../models/TicketType');
const TicketPurchase = require('../models/TicketPurchase');

const listTicketTypes = async (_req, res, next) => {
  try {
    const types = await TicketType.find();
    return res.json(types);
  } catch (err) {
    return next(err);
  }
};

const createTicketType = async (req, res, next) => {
  try {
    const type = await TicketType.create(req.validated.body);
    return res.status(201).json(type);
  } catch (err) {
    return next(err);
  }
};

const listTicketPurchases = async (_req, res, next) => {
  try {
    const purchases = await TicketPurchase.find();
    return res.json(purchases);
  } catch (err) {
    return next(err);
  }
};

const createTicketPurchase = async (req, res, next) => {
  try {
    const data = { ...req.validated.body, purchasedAt: new Date(req.validated.body.purchasedAt) };
    const purchase = await TicketPurchase.create(data);
    return res.status(201).json(purchase);
  } catch (err) {
    return next(err);
  }
};

module.exports = {
  listTicketTypes,
  createTicketType,
  listTicketPurchases,
  createTicketPurchase,
};
