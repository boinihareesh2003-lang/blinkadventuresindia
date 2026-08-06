import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const getBookings = async () => {
  const res = await API.get("/bookings");
  return res.data;
};

export const getTrips = async () => {
  const res = await API.get("/trips");
  return res.data;
};