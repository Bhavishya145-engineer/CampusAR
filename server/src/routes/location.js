const express = require('express');
const { body, validationResult } = require('express-validator');
const router = express.Router();
const Beacon = require('../models/Beacon');

router.post('/', [
  body('beaconIds').isArray().notEmpty(),
  body('signalStrengths').isArray().notEmpty()
], async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ error: 'Validation Failed', details: errors.array() });
    
    const { beaconIds, signalStrengths } = req.body;
    if (beaconIds.length !== signalStrengths.length) {
      return res.status(400).json({ error: 'Arrays must be of equal length' });
    }

    const beacons = await Beacon.find({ id: { $in: beaconIds } });
    if (beacons.length === 0) return res.status(404).json({ error: 'Beacons not found' });

    let sumWeights = 0;
    let xSum = 0;
    let zSum = 0;

    beacons.forEach((beacon) => {
      const idx = beaconIds.indexOf(beacon.id);
      const rssi = signalStrengths[idx];
      const weight = 1.0 / Math.abs(rssi); 
      xSum += beacon.coordinates.x * weight;
      zSum += beacon.coordinates.z * weight;
      sumWeights += weight;
    });

    res.json({ x: xSum / sumWeights, z: zSum / sumWeights });
  } catch(err) {
    next(err);
  }
});

module.exports = router;
