const express = require('express');
const { validate } = require('../middleware/validate');
const { idParam } = require('../validators/common');
const { groupCreate, groupUpdate } = require('../validators/groups');
const { listGroups, getGroup, createGroup, updateGroup, deleteGroup } = require('../controllers/groups');

const router = express.Router();

router.get('/', listGroups);
router.get('/:id', validate(idParam), getGroup);
router.post('/', validate(groupCreate), createGroup);
router.put('/:id', validate(idParam), validate(groupUpdate), updateGroup);
router.delete('/:id', validate(idParam), deleteGroup);

module.exports = router;
