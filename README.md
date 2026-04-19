# CampusAR

CampusAR is a fully functional University Indoor GPS and AR Navigation App. It features a complete Node/Express/MongoDB backend for location trilateration and routing, alongside an interactive React responsive frontend with AR capabilities.

## Setup Instructions

### Backend (server)
1. `cd server`
2. `npm install`
3. Setup MongoDB (ensure it's running locally at localhost:27017 or change `.env`)
4. run `npm run seed` to populate the DB.
5. run `npm start` to run the server on port 5000.

### Frontend (client)
1. `cd client`
2. `npm install`
3. run `npm run dev` to start Vite.

## API Setup
Environment Variable: `VITE_API_URL` ensures the frontend communicates with the backend correctly. Defaults to `http://localhost:5000/api`.

Endpoint samples:
- `GET /api/buildings`
- `GET /api/route?from=b1&to=b2&accessible=false`
- `POST /api/location` with body `{ "beaconIds": [], "signalStrengths": [] }`
