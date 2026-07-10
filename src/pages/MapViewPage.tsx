import { useState, useCallback, useEffect } from 'react';
import { MapView } from '../components/map/MapView';
import { SearchBar } from '../components/map/SearchBar';
import { DestinationCard } from '../components/courier/DestinationCard';
import { decodeToken } from '../lib/geocoder';
import { api } from '../lib/api';
import type { OATToken } from '../types';

interface MapViewPageProps {
  selectedToken?: OATToken | null;
  onTokenCleared?: () => void;
}

export function MapViewPage({ selectedToken, onTokenCleared }: MapViewPageProps) {
  const [destination, setDestination] = useState<OATToken | null>(null);
  const [mapCenter, setMapCenter] = useState<[number, number]>([27.4844, -29.3134]); // Maseru, Lesotho
  const [mapZoom, setMapZoom] = useState(12);
  const [markers, setMarkers] = useState<{ lat: number; lng: number; label?: string; color?: 'orange' | 'blue' }[]>([]);
  const [isNavigating, setIsNavigating] = useState(false);

  const handleDecode = useCallback(async (token: string) => {
    const decoded = decodeToken(token);
    if (decoded) {
      setMapCenter([decoded.lng, decoded.lat]);
      setMapZoom(16);
      setIsNavigating(true);

      const existing = await api.getTokenByCode(token);
      if (existing) {
        setDestination(existing);
        setMarkers([{ lat: existing.lat, lng: existing.lng, label: token, color: 'orange' }]);
      } else {
        setDestination({
          id: '',
          token,
          lat: decoded.lat,
          lng: decoded.lng,
          region_code: `${decoded.regionCode}-${decoded.countryCode}`,
          owner_id: null,
          status: 'active',
          created_at: new Date().toISOString(),
          metadata: {},
        });
        setMarkers([{ lat: decoded.lat, lng: decoded.lng, label: token, color: 'orange' }]);
      }
    }
  }, []);

  // Handle selectedToken from Profile page
  useEffect(() => {
    if (selectedToken) {
      setDestination(selectedToken);
      setMapCenter([selectedToken.lng, selectedToken.lat]);
      setMapZoom(16);
      setIsNavigating(true);
      setMarkers([{ lat: selectedToken.lat, lng: selectedToken.lng, label: selectedToken.token, color: 'orange' }]);
    }
  }, [selectedToken]);

  return (
    <div className="flex-1 relative md:ml-[360px] h-full bg-surface-container-highest">
      <MapView
        center={mapCenter}
        zoom={mapZoom}
        markers={markers}
        interactive={false}
        instant={isNavigating}
      />
      <SearchBar onDecode={handleDecode} />
      {destination && (
        <DestinationCard
          token={destination.token}
          status={destination.status.toUpperCase()}
          lat={destination.lat}
          lng={destination.lng}
          onClose={() => {
            setDestination(null);
            setIsNavigating(false);
            onTokenCleared?.();
          }}
        />
      )}
    </div>
  );
}
