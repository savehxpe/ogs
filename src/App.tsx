import { useState } from 'react';
import { AuthProvider } from './lib/auth';
import { SideNav } from './components/layout/SideNav';
import { MobileNav } from './components/layout/MobileNav';
import { MapViewPage } from './pages/MapViewPage';
import { MintPage } from './pages/MintPage';
import { CourierPage } from './pages/CourierPage';
import { ProfilePage } from './pages/ProfilePage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import type { NavPage, OATToken } from './types';

function App() {
  const [currentPage, setCurrentPage] = useState<NavPage>('mint');
  const [selectedToken, setSelectedToken] = useState<OATToken | null>(null);

  const handleTokenClick = (token: OATToken) => {
    setSelectedToken(token);
    setCurrentPage('map');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'map':
        return <MapViewPage selectedToken={selectedToken} onTokenCleared={() => setSelectedToken(null)} />;
      case 'mint':
        return <MintPage />;
      case 'courier':
        return <CourierPage />;
      case 'profile':
        return <ProfilePage onTokenClick={handleTokenClick} />;
      case 'analytics':
        return <AnalyticsPage />;
      default:
        return <MintPage />;
    }
  };

  return (
    <AuthProvider>
      <div className="bg-background h-screen w-full overflow-hidden flex font-headline">
        <SideNav currentPage={currentPage} onNavigate={setCurrentPage} />
        <ErrorBoundary>
          {renderPage()}
        </ErrorBoundary>
        <MobileNav currentPage={currentPage} onNavigate={setCurrentPage} />
      </div>
    </AuthProvider>
  );
}

export default App;
