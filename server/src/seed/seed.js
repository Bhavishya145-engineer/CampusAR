const mongoose = require('mongoose');
require('dotenv').config();
const Building = require('../models/Building');
const Room = require('../models/Room');
const Beacon = require('../models/Beacon');
const RouteEdge = require('../models/RouteEdge');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/campusar';

const buildingsData = [
  { id: 'b1', name: 'Main Hall', color: '#6366f1', floorsCount: 7, roomCount: 20, coordinates: { x: 0, z: 0 }, description: 'Central glass facade building.' },
  { id: 'b2', name: 'Library', color: '#06b6d4', floorsCount: 4, roomCount: 15, coordinates: { x: -10, z: -6 }, description: 'Wide glass windows with books.' },
  { id: 'b3', name: 'Science Block', color: '#10b981', floorsCount: 6, roomCount: 30, coordinates: { x: 10, z: -5 }, description: 'Labs and external pipes.' },
  { id: 'b4', name: 'Cafeteria', color: '#f59e0b', floorsCount: 2, roomCount: 8, coordinates: { x: -8, z: 7 }, description: 'Curved root building.' },
  { id: 'b5', name: 'Admin Block', color: '#ec4899', floorsCount: 4, roomCount: 10, coordinates: { x: 10, z: 7 }, description: 'Formal columns administration.' }
];

const roomsData = [];
buildingsData.forEach(b => {
  for (let i = 1; i <= 8; i++) {
    const floor = Math.ceil(i / 2);
    roomsData.push({
      id: `${b.id}-r${i}`,
      roomNumber: `${b.name.substring(0,2).toUpperCase()}${floor}0${i}`,
      name: `${b.name} Room ${i}`,
      type: i % 4 === 0 ? 'toilet' : (i % 3 === 0 ? 'office' : 'classroom'),
      floor: floor,
      accessible: true,
      buildingId: b.id
    });
  }
});

const beaconsData = [
  { id: 'beacon-1', coordinates: { x: -5, y: 1.7, z: -3 }, nearestBuildingId: 'b2' },
  { id: 'beacon-2', coordinates: { x: 5, y: 1.7, z: -2 }, nearestBuildingId: 'b3' },
  { id: 'beacon-3', coordinates: { x: -4, y: 1.7, z: 3 }, nearestBuildingId: 'b4' },
  { id: 'beacon-4', coordinates: { x: 5, y: 1.7, z: 3 }, nearestBuildingId: 'b5' },
  { id: 'beacon-5', coordinates: { x: 0, y: 1.7, z: -4 }, nearestBuildingId: 'b1' },
  { id: 'beacon-6', coordinates: { x: -10, y: 1.7, z: 0 }, nearestBuildingId: 'b2' },
  { id: 'beacon-7', coordinates: { x: 10, y: 1.7, z: 0 }, nearestBuildingId: 'b3' }
];

const routeEdgesData = [
  { from: 'b1', to: 'b2', distance: 45 },
  { from: 'b1', to: 'b3', distance: 42 },
  { from: 'b1', to: 'b4', distance: 38 },
  { from: 'b1', to: 'b5', distance: 35 },
  { from: 'b2', to: 'b4', distance: 38 },
  { from: 'b3', to: 'b5', distance: 52 }
];

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected. Dropping DB...');
    await Building.deleteMany({});
    await Room.deleteMany({});
    await Beacon.deleteMany({});
    await RouteEdge.deleteMany({});

    console.log('Inserting data...');
    await Building.insertMany(buildingsData);
    await Room.insertMany(roomsData);
    await Beacon.insertMany(beaconsData);
    await RouteEdge.insertMany(routeEdgesData);

    console.log('Seed Complete!');
    process.exit(0);
  } catch(err) {
    console.error(err);
    process.exit(1);
  }
}
seed();
