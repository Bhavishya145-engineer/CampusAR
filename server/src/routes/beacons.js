const express = require('express');
const router = express.Router();
const Beacon = require('../models/Beacon');

router.get('/', async (req, res, next) => {
  try {
    const beacons = await Beacon.find({}, '-_id -__v');
    res.json(beacons);
  } catch(err) {
    next(err);
  }
});

module.exports = router;
