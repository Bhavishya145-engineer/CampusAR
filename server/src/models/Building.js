const mongoose = require('mongoose');

const buildingSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  color: { type: String, required: true },
  floorsCount: { type: Number, required: true },
  roomCount: { type: Number, required: true },
  coordinates: {
    x: { type: Number, required: true },
    z: { type: Number, required: true }
  },
  description: { type: String, required: true }
}, { strict: false });

module.exports = mongoose.model('Building', buildingSchema);
