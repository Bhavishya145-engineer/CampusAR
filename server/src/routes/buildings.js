const express = require('express');
const router = express.Router();
const Building = require('../models/Building');
const Room = require('../models/Room');

router.get('/', async (req, res, next) => {
  try {
    const buildings = await Building.find({}, '-_id -__v');
    res.json(buildings);
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const building = await Building.findOne({ id: req.params.id }, '-_id -__v').lean();
    if (!building) return res.status(404).json({ error: 'Building not found', code: 404 });
    const rooms = await Room.find({ buildingId: req.params.id }, '-_id -__v').lean();
    building.rooms = rooms;
    res.json(building);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
