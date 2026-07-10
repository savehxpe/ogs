import { useState } from 'react';
import { useAuth } from '../../lib/auth';
import { AuthModal } from '../auth/AuthModal';
import { SettingsModal } from '../settings/SettingsModal';
import type { NavPage } from '../../types';

interface SideNavProps {
  currentPage: NavPage;
  onNavigate: (page: NavPage) => void;
}

const navItems: { page: NavPage; icon: string; label: string }[] = [
  { page: 'map', icon: 'map', label: 'Map View' },
  { page: 'mint', icon: 'add_location_alt', label: 'Mint OAT' },
  { page: 'courier', icon: 'local_shipping', label: 'Courier Ops' },
  { page: 'profile', icon: 'account_balance_wallet', label: 'My Tokens' },
  { page: 'analytics', icon: 'analytics', label: 'Analytics' },
];

export function SideNav({ currentPage, onNavigate }: SideNavProps) {
  const { user, signOut } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <>
      <nav className="bg-on-surface fixed left-0 top-0 h-full flex flex-col z-40 w-[360px] hidden md:flex">
        {/* Header */}
        <div className="p-8 border-b border-outline-variant/20 flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center">
            {user ? (
              <span className="font-headline text-[18px] font-bold text-on-primary-container uppercase">
                {user.email?.charAt(0).toUpperCase() || 'U'}
              </span>
            ) : (
              <span className="material-symbols-outlined text-on-primary-container" style={{ fontVariationSettings: "'FILL' 1" }}>
                account_circle
              </span>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="font-headline text-[20px] font-semibold text-primary-fixed leading-[28px]">
              Outworld Terminal
            </h1>
            <p className="font-mono text-[12px] font-bold tracking-[0.05em] text-secondary-fixed-dim uppercase truncate">
              {user ? user.email : 'Network Active'}
            </p>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 py-8 flex flex-col gap-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = currentPage === item.page;
            // Hide profile if not logged in
            if (item.page === 'profile' && !user) return null;

            return (
              <button
                key={item.page}
                onClick={() => onNavigate(item.page)}
                className={`px-4 py-3 flex items-center gap-4 transition-all duration-200 ease-in-out text-left w-full ${
                  isActive
                    ? 'bg-primary-container text-on-primary-container border-l-4 border-primary'
                    : 'text-secondary-fixed-dim hover:bg-secondary-container/10 hover:text-on-secondary-container'
                }`}
              >
                <span className="material-symbols-outlined">{item.icon}</span>
                <span className="font-mono text-[12px] font-bold tracking-[0.05em] uppercase">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Auth Section */}
        <div className="px-8 mb-4">
          {user ? (
            <button
              onClick={handleSignOut}
              className="w-full bg-transparent hover:bg-on-surface border border-outline-variant text-secondary-fixed-dim hover:text-inverse-on-surface font-mono text-[12px] font-bold tracking-[0.05em] py-3 uppercase flex justify-center items-center gap-2 transition-colors rounded-sm"
            >
              <span className="material-symbols-outlined text-[18px]">logout</span>
              Sign Out
            </button>
          ) : (
            <button
              onClick={() => setShowAuthModal(true)}
              className="w-full bg-primary hover:bg-surface-tint text-on-primary font-mono text-[12px] font-bold tracking-[0.05em] py-3 uppercase flex justify-center items-center gap-2 transition-colors rounded-sm"
            >
              <span className="material-symbols-outlined text-[18px]">login</span>
              Sign In
            </button>
          )}
        </div>

        {/* CTA */}
        <div className="px-8 mb-8">
          <button className="w-full bg-primary-container hover:bg-surface-tint text-on-primary-container font-mono text-[12px] font-bold tracking-[0.05em] py-3 uppercase flex justify-center items-center gap-2 transition-colors rounded-sm">
            <span className="material-symbols-outlined text-[18px]">add</span>
            New Mission
          </button>
        </div>

        {/* Footer */}
        <div className="border-t border-outline-variant/20 py-2">
          <button
            onClick={() => setShowSettingsModal(true)}
            className="text-secondary-fixed-dim hover:bg-secondary-container/10 hover:text-on-secondary-container px-4 py-3 flex items-center gap-4 transition-all duration-200 w-full text-left"
          >
            <span className="material-symbols-outlined">settings</span>
            <span className="font-mono text-[12px] font-bold tracking-[0.05em] uppercase">Settings</span>
          </button>
          <button className="text-secondary-fixed-dim hover:bg-secondary-container/10 hover:text-on-secondary-container px-4 py-3 flex items-center gap-4 transition-all duration-200 w-full text-left">
            <span className="material-symbols-outlined">help</span>
            <span className="font-mono text-[12px] font-bold tracking-[0.05em] uppercase">Support</span>
          </button>
        </div>
      </nav>

      {showAuthModal && <AuthModal onClose={() => setShowAuthModal(false)} />}
      {showSettingsModal && <SettingsModal onClose={() => setShowSettingsModal(false)} />}
    </>
  );
}
