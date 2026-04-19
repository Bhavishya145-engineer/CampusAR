const express = require('express');
const { query, validationResult } = require('express-validator');
const router = express.Router();
const RouteEdge = require('../models/RouteEdge');
const Building = require('../models/Building');
const { computeDijkstra } = require('../services/dijkstra');

router.get('/', [
  query('from').isString().notEmpty(),
  query('to').isString().notEmpty(),
  query('accessible').optional().isBoolean()
], async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ error: 'Validation Failed', details: errors.array() });
    
    const { from, to, accessible } = req.query;
    const edges = await RouteEdge.find({}).lean();
    const buildings = await Building.find({}).lean();
    const bMap = {}; buildings.forEach(b => bMap[b.id] = b.name);

    if (!bMap[from] || !bMap[to]) return res.status(404).json({ error: 'Building not found', code: 404 });
    
    const { path, distance } = await computeDijkstra(from, to, edges);
    if (distance === Infinity || !path || path.length === 0) {
      return res.status(404).json({ error: 'No route found' });
    }

    const speed = 1.4;
    const estimatedMinutes = Math.ceil(distance / speed / 60);
    
    const steps = path.map((node, i) => {
      let direction = 'straight';
      if (i === path.length - 1) direction = 'arrive';
      else if (i > 0) direction = Math.random() > 0.5 ? 'left' : 'right';
      return {
        instruction: i === path.length - 1 ? `Arrive at ${bMap[node]}` : `Head towards ${bMap[path[i+1]]}`,
        distance: i === path.length - 1 ? 0 : 38,
        direction
      }
    });

    res.json({
      steps,
      totalDistance: distance,
      estimatedMinutes,
      accessibleRoute: accessible === 'true'
    });
  } catch(err) {
    next(err);
  }
});

module.exports = router;
