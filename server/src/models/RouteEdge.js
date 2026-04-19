const mongoose = require('mongoose');

const routeEdgeSchema = new mongoose.Schema({
  from: { type: String, required: true },
  to: { type: String, required: true },
  distance: { type: Number, required: true }
});

module.exports = mongoose.model('RouteEdge', routeEdgeSchema);
