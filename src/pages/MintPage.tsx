import { useState, useCallback } from 'react';
import { MapView } from '../components/map/MapView';
import { MintPanel } from '../components/mint/MintPanel';

export function MintPage() {
  const [clickCoords, setClickCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [mapCenter] = useState<[number, number]>([27.4844, -29.3134]); // Maseru, Lesotho

  const handleMapClick = useCallback((lat: number, lng: number) => {
    setClickCoords({ lat, lng });
  }, []);

  const handleMintComplete = useCallback((_token: string) => {
    // Token is already displayed in MintPanel
  }, []);

  return (
    <div className="flex-1 relative md:ml-[360px] h-full bg-surface-container-highest">
      <MapView
        center={mapCenter}
        zoom={14}
        onMapClick={handleMapClick}
        interactive={true}
        markers={clickCoords ? [{ lat: clickCoords.lat, lng: clickCoords.lng, color: 'orange' }] : []}
      />
      <MintPanel clickCoords={clickCoords} onMintComplete={handleMintComplete} />
    </div>
  );
}
