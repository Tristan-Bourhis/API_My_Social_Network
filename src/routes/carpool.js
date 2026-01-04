const express = require('express');
const { validate } = require('../middleware/validate');
const { carpoolCreate } = require('../validators/carpool');
const { listCarpoolRides, createCarpoolRide } = require('../controllers/carpool');

const router = express.Router();

router.get('/', listCarpoolRides);
router.post('/', validate(carpoolCreate), createCarpoolRide);

module.exports = router;
