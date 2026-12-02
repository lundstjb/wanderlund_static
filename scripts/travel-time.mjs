// Rounded walk and drive estimates between two points, for guide drafts.
// Usage: node scripts/travel-time.mjs <lat1> <lng1> <lat2> <lng2>
// Home coordinates in src/data/properties.ts are rounded to ~1 km, so the
// output is deliberately coarse: nearest 5 minutes, nearest half mile.

const EARTH_RADIUS_MILES = 3958.8;
const DETOUR = 1.3; // street grid vs straight line
const WALK_MPH = 3;
const DRIVE_MPH = 25; // city streets, no traffic

/** Straight-line distance in miles between two lat/lng points. */
export function haversineMiles(lat1, lng1, lat2, lng2) {
  const rad = (d) => (d * Math.PI) / 180;
  const a =
    Math.sin(rad(lat2 - lat1) / 2) ** 2 +
    Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(rad(lng2 - lng1) / 2) ** 2;
  return 2 * EARTH_RADIUS_MILES * Math.asin(Math.sqrt(a));
}

const roundTo = (value, step) => Math.max(step, Math.round(value / step) * step);

/** Rounded estimates: { miles, walkMinutes, driveMinutes }. */
export function travelEstimate(lat1, lng1, lat2, lng2) {
  const miles = haversineMiles(lat1, lng1, lat2, lng2) * DETOUR;
  return {
    miles: roundTo(miles, 0.5),
    walkMinutes: roundTo((miles / WALK_MPH) * 60, 5),
    driveMinutes: roundTo((miles / DRIVE_MPH) * 60, 5),
  };
}

if (process.argv[1] && import.meta.url === new URL(process.argv[1], "file://").href) {
  const nums = process.argv.slice(2).map(Number);
  if (nums.length !== 4 || nums.some(Number.isNaN)) {
    console.error("Usage: node scripts/travel-time.mjs <lat1> <lng1> <lat2> <lng2>");
    process.exit(1);
  }
  console.log(JSON.stringify(travelEstimate(...nums)));
}
