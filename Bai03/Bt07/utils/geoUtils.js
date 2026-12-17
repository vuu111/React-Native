/**
 * Tính khoảng cách giữa 2 tọa độ GPS (đơn vị: mét) theo công thức Haversine
 */
export const haversineDistanceMeters = (coordA, coordB) => {
  if (!coordA || !coordB) return 0;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const R = 6371000; // Bán kính Trái Đất (mét)

  const dLat = toRad(coordB.latitude - coordA.latitude);
  const dLon = toRad(coordB.longitude - coordA.longitude);
  const lat1 = toRad(coordA.latitude);
  const lat2 = toRad(coordB.latitude);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

export const formatDistance = (meters) => {
  if (meters >= 1000) {
    return `${(meters / 1000).toFixed(2)} km`;
  }
  return `${Math.round(meters)} m`;
};

export const formatTime = (dateInput = new Date()) => {
  const d = new Date(dateInput);
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
};
