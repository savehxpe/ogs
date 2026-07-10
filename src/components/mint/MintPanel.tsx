import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../../lib/auth';
import { AuthModal } from '../auth/AuthModal';
import type { MintState } from '../../types';
import { generateOutworldToken } from '../../lib/geocoder';
import { findRegionByCoords } from '../../lib/regions';
import { api } from '../../lib/api';

interface MintPanelProps {
  clickCoords: { lat: number; lng: number } | null;
  onMintComplete: (token: string) => void;
}

export function MintPanel({ clickCoords, onMintComplete }: MintPanelProps) {
  const { user } = useAuth();
  const [state, setState] = useState<MintState>('instructions');
  const [progress, setProgress] = useState(0);
  const [mintedToken, setMintedToken] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [claiming, setClaiming] = useState(false);
  const [claimed, setClaimed] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const startMint = useCallback(async (lat: number, lng: number) => {
    setError(null);

    // Check if click is on land (within a valid region)
    const region = findRegionByCoords(lat, lng);
    const distanceFromCenter = Math.sqrt(
      Math.pow(lat - region.center_lat, 2) + Math.pow(lng - region.center_lng, 2)
    );

    // If too far from any region center (likely ocean), reject
    if (distanceFromCenter > 5) {
      setError('Please click on land. Ocean coordinates are not supported.');
      return;
    }

    setState('scanning');
    setProgress(0);
    setClaimed(false);

    const token = generateOutworldToken(lat, lng);

    // Simulate scanning animation
    let prog = 0;
    const interval = setInterval(() => {
      prog += Math.random() * 8;
      if (prog > 100) prog = 100;
      setProgress(prog);

      if (prog >= 100) {
        clearInterval(interval);
        setTimeout(async () => {
          try {
            await api.mintToken(token, lat, lng, region.code, region.countryCode);
          } catch {
            // Local fallback already handled
          }
          setMintedToken(token);
          setState('success');
          onMintComplete(token);
        }, 400);
      }
    }, 150);
  }, [onMintComplete]);

  useEffect(() => {
    if (clickCoords && state === 'instructions') {
      startMint(clickCoords.lat, clickCoords.lng);
    }
  }, [clickCoords, state, startMint]);

  const handleCopy = () => {
    navigator.clipboard.writeText(mintedToken);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveToProfile = async () => {
    if (!user) {
      setShowAuthModal(true);
      return;
    }

    setClaiming(true);
    try {
      await api.claimToken(mintedToken, user.id);
      setClaimed(true);
    } catch (error) {
      console.error('Failed to claim token:', error);
    } finally {
      setClaiming(false);
    }
  };

  const handleReset = () => {
    setState('instructions');
    setProgress(0);
    setMintedToken('');
    setClaimed(false);
    setError(null);
  };

  return (
    <>
      <div className="absolute right-4 md:right-8 top-8 w-[90%] md:w-[400px] bg-inverse-surface text-inverse-on-surface border border-outline shadow-[0_2px_4px_rgba(0,0,0,0.1)] flex flex-col z-50 rounded-lg overflow-hidden">
        {/* Top accent bar */}
        <div className="h-2 w-full bg-primary-container" />

        <div className="p-6 flex flex-col gap-6 relative overflow-hidden">
          {/* STATE 1: INSTRUCTIONS */}
          {state === 'instructions' && (
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 border-b border-on-secondary-fixed-variant pb-3">
                <span className="material-symbols-outlined text-primary-container text-3xl">satellite_alt</span>
                <h2 className="font-headline text-[20px] font-semibold uppercase text-inverse-on-surface tracking-tight leading-[28px]">
                  Geospatial Target
                </h2>
              </div>
              <p className="font-headline text-[14px] font-normal text-secondary-fixed-dim leading-[20px]">
                System ready. Zoom into the operational theater and click directly on a structural roof to designate and mint your immutable digital address.
              </p>

              {error && (
                <div className="bg-error-container border border-error/20 text-on-error-container px-4 py-3 rounded-sm font-mono text-[12px]">
                  {error}
                </div>
              )}

              <div className="bg-on-surface p-3 border border-on-secondary-fixed-variant flex items-start gap-3 mt-2 rounded-sm">
                <span className="material-symbols-outlined text-primary-container text-xl mt-0.5">mouse</span>
                <span className="font-mono text-[12px] font-medium text-secondary-fixed-dim leading-tight">
                  AWAITING_INPUT...
                </span>
              </div>
            </div>
          )}

          {/* STATE 2: SCANNING */}
          {state === 'scanning' && (
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 border-b border-on-secondary-fixed-variant pb-3">
                <span className="material-symbols-outlined text-primary-container text-3xl animate-pulse">radar</span>
                <h2 className="font-headline text-[20px] font-semibold uppercase text-inverse-on-surface tracking-tight leading-[28px]">
                  Analyzing Topography
                </h2>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex justify-between font-mono text-[12px] font-medium text-secondary-fixed-dim">
                  <span>EXTRACTING_COORD</span>
                  <span>{Math.floor(progress)}%</span>
                </div>
                <div className="h-1.5 w-full bg-on-surface border border-on-secondary-fixed-variant overflow-hidden rounded-sm">
                  <div
                    className="h-full bg-primary-container progress-fill"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
              <ul className="font-mono text-[10px] leading-tight text-secondary-fixed-dim opacity-70 mt-2 space-y-1">
                <li>&gt; LOCATING STRUCTURAL BOUNDARIES</li>
                <li className="opacity-50">&gt; VERIFYING SATELLITE TELEMETRY</li>
                <li className="opacity-30">&gt; GENERATING HASH IDENTIFIER</li>
              </ul>
            </div>
          )}

          {/* STATE 3: SUCCESS */}
          {state === 'success' && (
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-3 border-b border-on-secondary-fixed-variant pb-3">
                <span className="material-symbols-outlined text-primary-container text-3xl">check_circle</span>
                <h2 className="font-headline text-[20px] font-semibold uppercase text-inverse-on-surface tracking-tight leading-[28px]">
                  OAT Minted
                </h2>
              </div>
              <p className="font-headline text-[14px] font-normal text-secondary-fixed-dim leading-[20px]">
                Asset confirmed and recorded on-chain. Your unique Outworld Address Token is ready.
              </p>

              {/* Token Display */}
              <div className="bg-surface p-4 border-2 border-outline-variant flex flex-col items-center justify-center gap-1 relative rounded-sm">
                <span className="font-mono text-[10px] tracking-[0.05em] text-secondary uppercase absolute top-2 left-2 font-bold">
                  Designation ID
                </span>
                <span className="font-mono text-[20px] font-semibold text-on-surface tracking-widest mt-4">
                  {mintedToken}
                </span>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-3 mt-2">
                <button
                  onClick={handleSaveToProfile}
                  disabled={claiming || claimed}
                  className={`w-full font-mono text-[12px] font-bold tracking-[0.05em] uppercase py-3 flex items-center justify-center gap-2 transition-colors border border-transparent rounded-sm ${
                    claimed
                      ? 'bg-primary-container/50 text-on-primary-container cursor-default'
                      : 'bg-primary-container hover:bg-surface-tint text-on-primary-container'
                  } disabled:opacity-75`}
                >
                  <span className="material-symbols-outlined">
                    {claimed ? 'check_circle' : 'account_balance_wallet'}
                  </span>
                  {claimed ? 'Saved to Profile' : claiming ? 'Saving...' : 'Save to Profile'}
                </button>

                <button
                  onClick={handleCopy}
                  className="w-full bg-transparent hover:bg-on-surface text-secondary-fixed-dim hover:text-inverse-on-surface font-mono text-[12px] font-bold tracking-[0.05em] uppercase py-3 flex items-center justify-center gap-2 transition-colors border border-on-secondary-fixed-variant rounded-sm"
                >
                  <span className="material-symbols-outlined text-[16px]">{copied ? 'check' : 'content_copy'}</span>
                  {copied ? 'Copied!' : 'Copy to Clipboard'}
                </button>

                <button
                  onClick={handleReset}
                  className="w-full bg-transparent hover:bg-on-surface/50 text-secondary-fixed-dim hover:text-inverse-on-surface font-mono text-[12px] font-bold tracking-[0.05em] uppercase py-3 flex items-center justify-center gap-2 transition-colors border border-on-secondary-fixed-variant rounded-sm"
                >
                  <span className="material-symbols-outlined text-[16px]">refresh</span>
                  Mint Another
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {showAuthModal && <AuthModal onClose={() => setShowAuthModal(false)} />}
    </>
  );
}
