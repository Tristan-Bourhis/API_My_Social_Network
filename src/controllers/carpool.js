const CarpoolRide = require('../models/CarpoolRide');

const listCarpoolRides = async (_req, res, next) => {
  try {
    const rides = await CarpoolRide.find();
    return res.json(rides);
  } catch (err) {
    return next(err);
  }
};

const createCarpoolRide = async (req, res, next) => {
  try {
    const data = { ...req.validated.body, departureTime: new Date(req.validated.body.departureTime) };
    const ride = await CarpoolRide.create(data);
    return res.status(201).json(ride);
  } catch (err) {
    return next(err);
  }
};

module.exports = { listCarpoolRides, createCarpoolRide };
