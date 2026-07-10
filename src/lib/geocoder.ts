import { findRegionByCoords, REGIONS } from './regions';

export function generateOutworldToken(lat: number, lng: number): string {
  const region = findRegionByCoords(lat, lng);
  const latGrid = Math.round((lat + 90) * 100000);
  const lngGrid = Math.round((lng + 180) * 100000);

  const latHex = latGrid.toString(16).toUpperCase().padStart(4, '0').slice(-4);
  const lngHex = lngGrid.toString(16).toUpperCase().padStart(4, '0').slice(-4);

  return `OUT-${region.code}-${region.countryCode}-${latHex}-${lngHex}`;
}

export interface DecodedToken {
  lat: number;
  lng: number;
  regionCode: string;
  countryCode: string;
}

export function decodeToken(token: string): DecodedToken | null {
  const parts = token.split('-');

  // New format: OUT-CityCode-CountryCode-LatHex-LngHex (5 parts)
  if (parts.length === 5 && parts[0] === 'OUT') {
    const regionCode = parts[1];
    const countryCode = parts[2];
    const latHex = parts[3];
    const lngHex = parts[4];

    const region = REGIONS.find((r) => r.code === regionCode && r.countryCode === countryCode);
    if (!region) return null;

    const centerLatGrid = Math.round((region.center_lat + 90) * 100000);
    const centerLngGrid = Math.round((region.center_lng + 180) * 100000);

    const latOffset = parseInt(latHex, 16) - (centerLatGrid & 0xffff);
    const lngOffset = parseInt(lngHex, 16) - (centerLngGrid & 0xffff);

    const latGrid = centerLatGrid + latOffset;
    const lngGrid = centerLngGrid + lngOffset;

    const lat = latGrid / 100000 - 90;
    const lng = lngGrid / 100000 - 180;

    return { lat, lng, regionCode, countryCode };
  }

  // Legacy format: OUT-CityCode-LatHex-LngHex (4 parts)
  if (parts.length === 4 && parts[0] === 'OUT') {
    const regionCode = parts[1];
    const latHex = parts[2];
    const lngHex = parts[3];

    const region = REGIONS.find((r) => r.code === regionCode);
    if (!region) return null;

    const centerLatGrid = Math.round((region.center_lat + 90) * 100000);
    const centerLngGrid = Math.round((region.center_lng + 180) * 100000);

    const latOffset = parseInt(latHex, 16) - (centerLatGrid & 0xffff);
    const lngOffset = parseInt(lngHex, 16) - (centerLngGrid & 0xffff);

    const latGrid = centerLatGrid + latOffset;
    const lngGrid = centerLngGrid + lngOffset;

    const lat = latGrid / 100000 - 90;
    const lng = lngGrid / 100000 - 180;

    return { lat, lng, regionCode, countryCode: region.countryCode };
  }

  return null;
}
