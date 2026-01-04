const express = require('express');
const { validate } = require('../middleware/validate');
const { shoppingItemCreate } = require('../validators/shopping');
const { listShoppingItems, createShoppingItem } = require('../controllers/shopping');

const router = express.Router();

router.get('/', listShoppingItems);
router.post('/', validate(shoppingItemCreate), createShoppingItem);

module.exports = router;
