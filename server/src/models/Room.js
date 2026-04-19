const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  roomNumber: { type: String, required: true },
  name: { type: String, required: true },
  type: { type: String, enum: ['classroom', 'lab', 'office', 'toilet', 'library'], required: true },
  floor: { type: Number, required: true },
  accessible: { type: Boolean, default: true },
  buildingId: { type: String, required: true }
});

roomSchema.index({ roomNumber: 'text', name: 'text' });
module.exports = mongoose.model('Room', roomSchema);
