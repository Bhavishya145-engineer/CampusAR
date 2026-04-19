const mongoose = require('mongoose');

const beaconSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  coordinates: {
    x: { type: Number, required: true },
    y: { type: Number, required: true },
    z: { type: Number, required: true }
  },
  signalStrength: { type: Number, default: -50 },
  nearestBuildingId: { type: String, required: true }
});

module.exports = mongoose.model('Beacon', beaconSchema);
