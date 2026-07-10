import { useState } from 'react';
import { useAuth } from '../../lib/auth';
import { AuthModal } from '../auth/AuthModal';
import type { NavPage } from '../../types';

interface MobileNavProps {
  currentPage: NavPage;
  onNavigate: (page: NavPage) => void;
}

const navItems: { page: NavPage; icon: string; label: string }[] = [
  { page: 'map', icon: 'map', label: 'Map' },
  { page: 'mint', icon: 'add_location_alt', label: 'Mint' },
  { page: 'courier', icon: 'local_shipping', label: 'Ops' },
  { page: 'profile', icon: 'account_balance_wallet', label: 'Tokens' },
  { page: 'analytics', icon: 'analytics', label: 'Stats' },
];

export function MobileNav({ currentPage, onNavigate }: MobileNavProps) {
  const { user, signOut } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);

  return (
    <>
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-on-surface border-t border-outline-variant/20 z-50 flex">
        {navItems.map((item) => {
          const isActive = currentPage === item.page;
          // Hide profile if not logged in
          if (item.page === 'profile' && !user) return null;

          return (
            <button
              key={item.page}
              onClick={() => onNavigate(item.page)}
              className={`flex-1 flex flex-col items-center py-3 gap-1 transition-colors ${
                isActive ? 'text-primary-container' : 'text-secondary-fixed-dim'
              }`}
            >
              <span className="material-symbols-outlined text-[22px]">{item.icon}</span>
              <span className="font-mono text-[10px] font-bold tracking-[0.05em] uppercase">
                {item.label}
              </span>
            </button>
          );
        })}

        {/* Auth button on mobile */}
        {user ? (
          <button
            onClick={signOut}
            className="flex-1 flex flex-col items-center py-3 gap-1 text-secondary-fixed-dim"
          >
            <span className="material-symbols-outlined text-[22px]">logout</span>
            <span className="font-mono text-[10px] font-bold tracking-[0.05em] uppercase">
              Out
            </span>
          </button>
        ) : (
          <button
            onClick={() => setShowAuthModal(true)}
            className="flex-1 flex flex-col items-center py-3 gap-1 text-primary-container"
          >
            <span className="material-symbols-outlined text-[22px]">login</span>
            <span className="font-mono text-[10px] font-bold tracking-[0.05em] uppercase">
              Sign In
            </span>
          </button>
        )}
      </nav>

      {showAuthModal && <AuthModal onClose={() => setShowAuthModal(false)} />}
    </>
  );
}
