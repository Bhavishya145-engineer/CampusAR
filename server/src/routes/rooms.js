const express = require('express');
const { query, validationResult } = require('express-validator');
const router = express.Router();
const Room = require('../models/Room');
const Building = require('../models/Building');

router.get('/search', [
  query('q').isString().trim().notEmpty().withMessage('Query parameter q is required')
], async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ error: 'Validation Failed', details: errors.array() });
    
    const term = req.query.q;
    const regex = new RegExp(term, 'i');
    
    const rooms = await Room.find({ $or: [{ roomNumber: regex }, { name: regex }] }).lean();
    
    const matchingBuildings = await Building.find({ name: regex }).lean();
    const buildingIds = matchingBuildings.map(b => b.id);
    const roomsFromBuildings = await Room.find({ buildingId: { $in: buildingIds } }).lean();
    
    const allRoomsMap = new Map();
    [...rooms, ...roomsFromBuildings].forEach(r => allRoomsMap.set(r.id, r));
    const allRooms = Array.from(allRoomsMap.values());
    
    const buildings = await Building.find({});
    const buildingMap = {};
    buildings.forEach(b => buildingMap[b.id] = b.name);
    
    const results = allRooms.map(r => ({ ...r, buildingName: buildingMap[r.buildingId] }));
    res.json(results);
  } catch(err) {
    next(err);
  }
});

module.exports = router;
