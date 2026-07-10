import { useAuth } from '../../lib/auth';

interface SettingsModalProps {
  onClose: () => void;
}

export function SettingsModal({ onClose }: SettingsModalProps) {
  const { supabase, user } = useAuth();

  return (
    <div className="fixed inset-0 bg-on-surface/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
      <div className="bg-inverse-surface border border-outline-variant shadow-2xl w-full max-w-md rounded-lg overflow-hidden">
        {/* Header */}
        <div className="h-2 w-full bg-primary-container" />

        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-headline text-[20px] font-semibold text-inverse-on-surface uppercase leading-[28px]">
              Settings
            </h2>
            <button
              onClick={onClose}
              className="text-secondary-fixed-dim hover:text-inverse-on-surface transition-colors"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          <div className="space-y-6">
            {/* About Section */}
            <div>
              <h3 className="font-mono text-[12px] font-bold tracking-[0.05em] text-secondary-fixed-dim uppercase mb-3">
                About
              </h3>
              <div className="bg-on-surface border border-outline-variant rounded-sm p-4 space-y-2">
                <div className="flex justify-between">
                  <span className="font-mono text-[12px] text-secondary-fixed-dim">App</span>
                  <span className="font-mono text-[12px] text-inverse-on-surface">Outworld Terminal</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-mono text-[12px] text-secondary-fixed-dim">Version</span>
                  <span className="font-mono text-[12px] text-inverse-on-surface">0.1.0 MVP</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-mono text-[12px] text-secondary-fixed-dim">Build</span>
                  <span className="font-mono text-[12px] text-inverse-on-surface">2026.07.09</span>
                </div>
              </div>
            </div>

            {/* Connection Status */}
            <div>
              <h3 className="font-mono text-[12px] font-bold tracking-[0.05em] text-secondary-fixed-dim uppercase mb-3">
                Connection
              </h3>
              <div className="bg-on-surface border border-outline-variant rounded-sm p-4 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-mono text-[12px] text-secondary-fixed-dim">Supabase</span>
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${supabase ? 'bg-green-500' : 'bg-red-500'}`} />
                    <span className="font-mono text-[12px] text-inverse-on-surface">
                      {supabase ? 'Connected' : 'Disconnected'}
                    </span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-mono text-[12px] text-secondary-fixed-dim">User</span>
                  <span className="font-mono text-[12px] text-inverse-on-surface truncate max-w-[200px]">
                    {user?.email || 'Not signed in'}
                  </span>
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="bg-primary-container/10 border border-primary-container/30 rounded-sm p-4">
              <p className="font-mono text-[12px] text-primary-container leading-tight">
                Outworld is a decentralized geolocation and digital addressing system for Southern Africa.
                All tokens are stored on-chain for immutable proof of location.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
