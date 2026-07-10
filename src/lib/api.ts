import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { OATToken } from '../types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

let supabase: SupabaseClient | null = null;

if (supabaseUrl && supabaseAnonKey) {
  supabase = createClient(supabaseUrl, supabaseAnonKey);
}

const localStore: OATToken[] = [];

export interface AnalyticsData {
  totalTokens: number;
  claimedTokens: number;
  unclaimedTokens: number;
  uniqueRegions: number;
  tokensByRegion: Record<string, number>;
  recentTokens: OATToken[];
  lastUpdated: string;
}

export const api = {
  isConfigured: () => supabase !== null,

  async mintToken(token: string, lat: number, lng: number, regionCode: string, countryCode: string): Promise<OATToken> {
    const record: OATToken = {
      id: crypto.randomUUID(),
      token,
      lat,
      lng,
      region_code: `${regionCode}-${countryCode}`,
      owner_id: null,
      status: 'active',
      created_at: new Date().toISOString(),
      metadata: {},
    };

    if (supabase) {
      const { data, error } = await supabase
        .from('oat_tokens')
        .insert(record)
        .select()
        .single();
      if (error) throw error;
      return data;
    }

    localStore.push(record);
    return record;
  },

  async getAllTokens(): Promise<OATToken[]> {
    if (supabase) {
      const { data, error } = await supabase
        .from('oat_tokens')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      return data;
    }
    return [...localStore];
  },

  async getTokenByCode(token: string): Promise<OATToken | null> {
    if (supabase) {
      const { data, error } = await supabase
        .from('oat_tokens')
        .select('*')
        .eq('token', token)
        .single();
      if (error) return null;
      return data;
    }
    return localStore.find((t) => t.token === token) || null;
  },

  async claimToken(token: string, userId: string): Promise<OATToken | null> {
    if (supabase) {
      const { data, error } = await supabase
        .from('oat_tokens')
        .update({ owner_id: userId })
        .eq('token', token)
        .select()
        .single();
      if (error) throw error;
      return data;
    }

    const localToken = localStore.find((t) => t.token === token);
    if (localToken) {
      localToken.owner_id = userId;
      return localToken;
    }
    return null;
  },

  async getUserTokens(userId: string): Promise<OATToken[]> {
    if (supabase) {
      const { data, error } = await supabase
        .from('oat_tokens')
        .select('*')
        .eq('owner_id', userId)
        .order('created_at', { ascending: false });
      if (error) throw error;
      return data;
    }
    return localStore.filter((t) => t.owner_id === userId);
  },

  async fetchAnalytics(): Promise<AnalyticsData> {
    if (supabase) {
      const { data: tokens, error } = await supabase
        .from('oat_tokens')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;

      const totalTokens = tokens.length;
      const claimedTokens = tokens.filter((t) => t.owner_id !== null).length;
      const unclaimedTokens = totalTokens - claimedTokens;
      const uniqueRegions = new Set(tokens.map((t) => t.region_code)).size;

      const tokensByRegion = tokens.reduce((acc, token) => {
        acc[token.region_code] = (acc[token.region_code] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

      return {
        totalTokens,
        claimedTokens,
        unclaimedTokens,
        uniqueRegions,
        tokensByRegion,
        recentTokens: tokens.slice(0, 10),
        lastUpdated: new Date().toISOString(),
      };
    }

    const totalTokens = localStore.length;
    const claimedTokens = localStore.filter((t) => t.owner_id !== null).length;
    const unclaimedTokens = totalTokens - claimedTokens;
    const uniqueRegions = new Set(localStore.map((t) => t.region_code)).size;

    const tokensByRegion = localStore.reduce((acc, token) => {
      acc[token.region_code] = (acc[token.region_code] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return {
      totalTokens,
      claimedTokens,
      unclaimedTokens,
      uniqueRegions,
      tokensByRegion,
      recentTokens: localStore.slice(0, 10),
      lastUpdated: new Date().toISOString(),
    };
  },
};
