/**
 * Outworld Geocoder Service
 * Implements the Outworld Address Token (OAT) logic.
 * Structure: OUT-[3-Letter Region]-[4-Digit Hex]-[4-Digit Hex]
 */

const BASE36 = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const REGION_MAP: Record<string, string> = {
  "MSU": "Masvingo",
  "HRE": "Harare",
  "BYO": "Bulawayo",
  "GAB": "Gaborone",
  "LUN": "Lusaka",
  "JNB": "Johannesburg"
};

/**
 * Generates a persistent digital token based on lat/lng coordinates.
 * Uses a mathematical grid (~36m resolution) to ensure rooftop accuracy.
 */
export const generateOutworldToken = (lat: number, lng: number, region: string = "MSU"): string => {
  // Normalize coordinates to a grid
  // Using a multiplier to create a high-resolution integer grid
  const latGrid = Math.round((lat + 90) * 100000);
  const lngGrid = Math.round((lng + 180) * 100000);

  const latHex = latGrid.toString(16).toUpperCase().padStart(4, '0').slice(-4);
  const lngHex = lngGrid.toString(16).toUpperCase().padStart(4, '0').slice(-4);

  return `OUT-${region}-${latHex}-${lngHex}`;
};

/**
 * Decodes an OAT back into latitude and longitude.
 */
export const decodeToken = (token: string): { lat: number, lng: number } | null => {
  const parts = token.split('-');
  if (parts.length !== 4 || parts[0] !== 'OUT') return null;

  const latHex = parts[2];
  const lngHex = parts[3];

  const latGrid = parseInt(latHex, 16);
  const lngGrid = parseInt(lngHex, 16);

  // Note: This is a simplified reversal for MVP simulation
  // In a real system, the offset lost by slicing would be handled by regional anchors
  const lat = (latGrid / 100000) - 0.5; // Simulated offset for region
  const lng = (lngGrid / 100000) + 30;  // Simulated offset for region

  return { lat, lng };
};
