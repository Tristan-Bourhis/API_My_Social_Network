const express = require('express');
const { validate } = require('../middleware/validate');
const { idParam } = require('../validators/common');
const { userCreate, userUpdate } = require('../validators/users');
const { listUsers, getUser, createUser, updateUser, deleteUser } = require('../controllers/users');

const router = express.Router();

router.get('/', listUsers);
router.get('/:id', validate(idParam), getUser);
router.post('/', validate(userCreate), createUser);
router.put('/:id', validate(idParam), validate(userUpdate), updateUser);
router.delete('/:id', validate(idParam), deleteUser);

module.exports = router;
