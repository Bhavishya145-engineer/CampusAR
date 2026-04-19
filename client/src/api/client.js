import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const fetcher = async (url, options = {}) => {
  try {
    const res = await axios({ url: `${API_URL}${url}`, ...options });
    return { data: res.data, error: null };
  } catch (err) {
    return { data: null, error: err.response?.data?.error || err.message || 'API Error' };
  }
};

export const getBuildings = () => fetcher('/buildings');
export const getBuildingById = (id) => fetcher(`/buildings/${id}`);
export const searchRooms = (query) => fetcher(`/rooms/search?q=${encodeURIComponent(query)}`);
export const getRoute = (fromId, toId, accessible) => fetcher(`/route?from=${fromId}&to=${toId}&accessible=${accessible}`);
export const getBeacons = () => fetcher('/beacons');
export const postLocation = (beaconIds, signalStrengths) => fetcher('/location', { method: 'POST', data: { beaconIds, signalStrengths }});
