export interface OATToken {
  id: string;
  token: string;
  lat: number;
  lng: number;
  region_code: string;
  owner_id: string | null;
  status: 'active' | 'claimed' | 'disputed';
  created_at: string;
  metadata: Record<string, unknown>;
}

export interface Profile {
  id: string;
  username: string;
  created_at: string;
}

export type MintState = 'instructions' | 'scanning' | 'success';

export type NavPage = 'map' | 'mint' | 'courier' | 'analytics' | 'profile';
