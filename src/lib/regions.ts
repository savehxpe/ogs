export interface Region {
  code: string;
  countryCode: string;
  name: string;
  country: string;
  center_lat: number;
  center_lng: number;
  bbox_north: number;
  bbox_south: number;
  bbox_east: number;
  bbox_west: number;
}

export const REGIONS: Region[] = [
  {
    code: 'MSU',
    countryCode: 'LSO',
    name: 'Maseru',
    country: 'Lesotho',
    center_lat: -29.3134,
    center_lng: 27.4844,
    bbox_north: -29.0,
    bbox_south: -29.6,
    bbox_east: 27.8,
    bbox_west: 27.1,
  },
  {
    code: 'MSU',
    countryCode: 'ZWE',
    name: 'Masvingo',
    country: 'Zimbabwe',
    center_lat: -20.0637,
    center_lng: 30.8276,
    bbox_north: -19.5,
    bbox_south: -21.0,
    bbox_east: 31.5,
    bbox_west: 30.0,
  },
  {
    code: 'HRE',
    countryCode: 'ZWE',
    name: 'Harare',
    country: 'Zimbabwe',
    center_lat: -17.8252,
    center_lng: 31.0335,
    bbox_north: -17.6,
    bbox_south: -18.1,
    bbox_east: 31.3,
    bbox_west: 30.8,
  },
  {
    code: 'BYO',
    countryCode: 'ZWE',
    name: 'Bulawayo',
    country: 'Zimbabwe',
    center_lat: -20.1325,
    center_lng: 28.6265,
    bbox_north: -19.9,
    bbox_south: -20.4,
    bbox_east: 28.9,
    bbox_west: 28.3,
  },
  {
    code: 'GAB',
    countryCode: 'BWA',
    name: 'Gaborone',
    country: 'Botswana',
    center_lat: -24.6282,
    center_lng: 25.9231,
    bbox_north: -24.4,
    bbox_south: -24.9,
    bbox_east: 26.2,
    bbox_west: 25.6,
  },
  {
    code: 'LUN',
    countryCode: 'ZMB',
    name: 'Lusaka',
    country: 'Zambia',
    center_lat: -15.4167,
    center_lng: 28.2833,
    bbox_north: -15.2,
    bbox_south: -15.6,
    bbox_east: 28.5,
    bbox_west: 28.0,
  },
  {
    code: 'JNB',
    countryCode: 'ZAF',
    name: 'Johannesburg',
    country: 'South Africa',
    center_lat: -26.2041,
    center_lng: 28.0473,
    bbox_north: -25.8,
    bbox_south: -26.5,
    bbox_east: 28.4,
    bbox_west: 27.7,
  },
];

export function findRegionByCoords(lat: number, lng: number): Region {
  for (const region of REGIONS) {
    if (
      lat >= region.bbox_south &&
      lat <= region.bbox_north &&
      lng >= region.bbox_west &&
      lng <= region.bbox_east
    ) {
      return region;
    }
  }
  let closest = REGIONS[0];
  let minDist = Infinity;
  for (const region of REGIONS) {
    const dist = Math.sqrt(
      Math.pow(lat - region.center_lat, 2) + Math.pow(lng - region.center_lng, 2)
    );
    if (dist < minDist) {
      minDist = dist;
      closest = region;
    }
  }
  return closest;
}

export function getRegionDisplayName(regionCode: string): string {
  const code = regionCode.split('-')[0];
  const country = regionCode.split('-')[1];
  const region = REGIONS.find((r) =>
    r.code === code && (!country || r.countryCode === country)
  );
  return region ? `${region.name}, ${region.country}` : regionCode;
}
