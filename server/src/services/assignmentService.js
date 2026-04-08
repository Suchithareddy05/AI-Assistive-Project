import { Electrician } from "../models/Electrician.js";
import { calculateDistanceKm } from "../utils/haversine.js";

export const findNearestElectrician = async ({ serviceName, coordinates }) => {
  const electricians = await Electrician.find({
    availability: true,
    active: true,
    skills: serviceName
  });

  if (!electricians.length) {
    return null;
  }

  const ranked = electricians
    .map((electrician) => {
      const distanceKm = calculateDistanceKm(coordinates, electrician.coordinates);
      const etaMinutes = Math.max(15, Math.round(distanceKm * 8));
      return { electrician, distanceKm, etaMinutes };
    })
    .sort((a, b) => {
      if (a.distanceKm !== b.distanceKm) return a.distanceKm - b.distanceKm;
      return b.electrician.rating - a.electrician.rating;
    });

  return ranked[0];
};
