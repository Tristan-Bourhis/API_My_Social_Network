const ShoppingItem = require('../models/ShoppingItem');

const listShoppingItems = async (_req, res, next) => {
  try {
    const items = await ShoppingItem.find();
    return res.json(items);
  } catch (err) {
    return next(err);
  }
};

const createShoppingItem = async (req, res, next) => {
  try {
    const data = { ...req.validated.body, arrivalTime: new Date(req.validated.body.arrivalTime) };
    const item = await ShoppingItem.create(data);
    return res.status(201).json(item);
  } catch (err) {
    return next(err);
  }
};

module.exports = { listShoppingItems, createShoppingItem };
