import { useEffect, useState } from 'react';
import { useAuth } from '../lib/auth';
import { api } from '../lib/api';
import { getRegionDisplayName } from '../lib/regions';
import type { OATToken } from '../types';

interface ProfilePageProps {
  onTokenClick?: (token: OATToken) => void;
}

export function ProfilePage({ onTokenClick }: ProfilePageProps) {
  const { user } = useAuth();
  const [tokens, setTokens] = useState<OATToken[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTokens = async () => {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        const userTokens = await api.getUserTokens(user.id);
        setTokens(userTokens);
      } catch (error) {
        console.error('Failed to load user tokens:', error);
      } finally {
        setLoading(false);
      }
    };

    loadTokens();
  }, [user]);

  if (!user) {
    return (
      <div className="flex-1 relative md:ml-[360px] h-full bg-surface p-8 overflow-y-auto flex items-center justify-center">
        <div className="text-center">
          <span className="material-symbols-outlined text-6xl text-secondary mb-4">lock</span>
          <h2 className="font-headline text-[24px] font-bold text-on-surface mb-2">
            Sign In Required
          </h2>
          <p className="font-mono text-[14px] text-secondary">
            Please sign in to view your tokens
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 relative md:ml-[360px] h-full bg-surface p-8 overflow-y-auto">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-headline text-[32px] font-bold text-on-surface leading-[40px] tracking-[-0.02em]">
            My Tokens
          </h1>
          <p className="font-mono text-[14px] text-secondary mt-2">
            {user.email} • {tokens.length} token{tokens.length !== 1 ? 's' : ''} minted
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center py-12">
            <span className="material-symbols-outlined text-4xl text-secondary animate-spin">
              progress_activity
            </span>
          </div>
        )}

        {/* Empty State */}
        {!loading && tokens.length === 0 && (
          <div className="text-center py-12 bg-surface-container-lowest border border-outline-variant rounded-lg">
            <span className="material-symbols-outlined text-6xl text-secondary mb-4">
              add_location_alt
            </span>
            <h3 className="font-headline text-[20px] font-semibold text-on-surface mb-2">
              No Tokens Yet
            </h3>
            <p className="font-mono text-[14px] text-secondary">
              Mint your first OAT token to get started
            </p>
          </div>
        )}

        {/* Token List */}
        {!loading && tokens.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tokens.map((token) => (
              <div
                key={token.id}
                onClick={() => onTokenClick?.(token)}
                className="bg-surface-container-lowest border border-outline-variant p-6 rounded-lg hover:border-primary-container transition-colors cursor-pointer"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span className="font-mono text-[10px] font-bold tracking-[0.05em] text-secondary uppercase">
                      Token
                    </span>
                    <p className="font-mono text-[18px] font-semibold text-on-surface tracking-widest mt-1">
                      {token.token}
                    </p>
                  </div>
                  <span className="bg-primary-container text-on-primary-container font-mono text-[10px] font-bold tracking-[0.05em] px-2 py-1 rounded-sm uppercase">
                    {token.status}
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[16px] text-secondary">
                      location_on
                    </span>
                    <span className="font-mono text-[12px] text-secondary">
                      {token.lat.toFixed(4)}°S, {token.lng.toFixed(4)}°E
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[16px] text-secondary">
                      map
                    </span>
                    <span className="font-mono text-[12px] text-secondary">
                      {getRegionDisplayName(token.region_code)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[16px] text-secondary">
                      schedule
                    </span>
                    <span className="font-mono text-[12px] text-secondary">
                      {new Date(token.created_at).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
