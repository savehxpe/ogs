import { useEffect, useState } from 'react';
import { api, type AnalyticsData } from '../lib/api';
import { getRegionDisplayName } from '../lib/regions';

export function AnalyticsPage() {
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadAnalytics = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.fetchAnalytics();
      setAnalytics(data);
    } catch (err) {
      setError('Failed to load analytics');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAnalytics();
  }, []);

  const formatTimeAgo = (timestamp: string) => {
    const seconds = Math.floor((Date.now() - new Date(timestamp).getTime()) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  if (loading) {
    return (
      <div className="flex-1 relative md:ml-[360px] h-full bg-surface p-8 overflow-y-auto flex items-center justify-center">
        <span className="material-symbols-outlined text-4xl text-secondary animate-spin">
          progress_activity
        </span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex-1 relative md:ml-[360px] h-full bg-surface p-8 overflow-y-auto">
        <div className="bg-error-container border border-error/20 text-on-error-container px-4 py-3 rounded-sm font-mono text-[12px]">
          {error}
        </div>
      </div>
    );
  }

  if (!analytics || analytics.totalTokens === 0) {
    return (
      <div className="flex-1 relative md:ml-[360px] h-full bg-surface p-8 overflow-y-auto">
        <h1 className="font-headline text-[32px] font-bold text-on-surface leading-[40px] tracking-[-0.02em] mb-2">
          Analytics
        </h1>
        <div className="text-center py-12">
          <span className="material-symbols-outlined text-6xl text-secondary mb-4">analytics</span>
          <h3 className="font-headline text-[20px] font-semibold text-on-surface mb-2">
            No Data Yet
          </h3>
          <p className="font-mono text-[14px] text-secondary">
            Mint your first token to see analytics
          </p>
        </div>
      </div>
    );
  }

  const maxRegionCount = Math.max(...Object.values(analytics.tokensByRegion));

  return (
    <div className="flex-1 relative md:ml-[360px] h-full bg-surface p-8 overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-headline text-[32px] font-bold text-on-surface leading-[40px] tracking-[-0.02em]">
            Analytics
          </h1>
          <p className="font-mono text-[12px] text-secondary mt-2">
            Last updated: {new Date(analytics.lastUpdated).toLocaleTimeString()}
          </p>
        </div>
        <button
          onClick={loadAnalytics}
          className="bg-primary-container hover:bg-surface-tint text-on-primary-container font-mono text-[12px] font-bold tracking-[0.05em] px-4 py-2 uppercase flex items-center gap-2 transition-colors rounded-sm"
        >
          <span className="material-symbols-outlined text-[18px]">refresh</span>
          Refresh
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-lg">
          <span className="font-mono text-[12px] font-bold tracking-[0.05em] text-secondary uppercase">
            Total Tokens
          </span>
          <p className="font-mono text-[32px] font-bold text-on-surface mt-2">
            {analytics.totalTokens}
          </p>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-lg">
          <span className="font-mono text-[12px] font-bold tracking-[0.05em] text-secondary uppercase">
            Claimed
          </span>
          <p className="font-mono text-[32px] font-bold text-primary-container mt-2">
            {analytics.claimedTokens}
          </p>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-lg">
          <span className="font-mono text-[12px] font-bold tracking-[0.05em] text-secondary uppercase">
            Unclaimed
          </span>
          <p className="font-mono text-[32px] font-bold text-secondary mt-2">
            {analytics.unclaimedTokens}
          </p>
        </div>
      </div>

      {/* Regional Distribution */}
      <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-lg mb-8">
        <h2 className="font-headline text-[20px] font-semibold text-on-surface mb-6 uppercase">
          Tokens by Region
        </h2>
        <div className="space-y-4">
          {Object.entries(analytics.tokensByRegion)
            .sort(([, a], [, b]) => b - a)
            .map(([region, count]) => {
              const percentage = (count / maxRegionCount) * 100;
              const percentOfTotal = ((count / analytics.totalTokens) * 100).toFixed(1);
              return (
                <div key={region} className="flex items-center gap-3">
                  <span className="font-mono text-[12px] font-bold text-on-surface w-40 truncate" title={getRegionDisplayName(region)}>
                    {getRegionDisplayName(region)}
                  </span>
                  <div className="flex-1 bg-surface-container-low h-4 rounded-sm overflow-hidden">
                    <div
                      className="h-full bg-primary-container transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="font-mono text-[12px] text-secondary w-28 text-right">
                    {count} ({percentOfTotal}%)
                  </span>
                </div>
              );
            })}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-lg">
        <h2 className="font-headline text-[20px] font-semibold text-on-surface mb-6 uppercase">
          Recent Activity
        </h2>
        <div className="space-y-3">
          {analytics.recentTokens.map((token) => (
            <div
              key={token.id}
              className="flex items-center justify-between py-3 border-b border-outline-variant/20 last:border-0"
            >
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary-container text-[20px]">
                  {token.owner_id ? 'check_circle' : 'radio_button_unchecked'}
                </span>
                <div>
                  <p className="font-mono text-[14px] font-semibold text-on-surface tracking-wider">
                    {token.token}
                  </p>
                  <p className="font-mono text-[10px] text-secondary">
                    {getRegionDisplayName(token.region_code)} &bull; {token.lat.toFixed(4)}&deg;S, {token.lng.toFixed(4)}&deg;E
                  </p>
                </div>
              </div>
              <span className="font-mono text-[12px] text-secondary">
                {formatTimeAgo(token.created_at)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
