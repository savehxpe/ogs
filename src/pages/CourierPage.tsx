import { useState } from 'react';
import { MapView } from '../components/map/MapView';
import { DestinationCard } from '../components/courier/DestinationCard';

const mockMissions = [
  {
    id: '1',
    token: 'OUT-JNB-ZAF-4A21-B8F3',
    status: 'VERIFIED' as const,
    lat: -26.2041,
    lng: 28.0473,
    label: 'Mission Alpha',
  },
  {
    id: '2',
    token: 'OUT-HRE-ZWE-7C12-3D91',
    status: 'ACTIVE' as const,
    lat: -17.8252,
    lng: 31.0335,
    label: 'Mission Bravo',
  },
];

export function CourierPage() {
  const [selectedMission, setSelectedMission] = useState(mockMissions[0]);

  return (
    <div className="flex-1 relative md:ml-[360px] h-full bg-surface-container-highest flex flex-col">
      {/* Mission List Header */}
      <div className="absolute top-8 left-4 md:left-8 z-30 flex flex-col gap-2">
        <h2 className="font-headline text-[20px] font-semibold text-on-surface uppercase leading-[28px]">
          Active Missions
        </h2>
        <div className="flex gap-2">
          {mockMissions.map((mission) => (
            <button
              key={mission.id}
              onClick={() => setSelectedMission(mission)}
              className={`px-3 py-1.5 font-mono text-[12px] font-medium tracking-wider rounded-sm border transition-colors ${
                selectedMission.id === mission.id
                  ? 'bg-primary-container text-on-primary-container border-primary-container'
                  : 'bg-surface-container-lowest text-on-surface border-outline-variant hover:border-primary-container'
              }`}
            >
              {mission.label}
            </button>
          ))}
        </div>
      </div>

      <MapView
        center={[selectedMission.lng, selectedMission.lat]}
        zoom={12}
        markers={[
          { lat: selectedMission.lat, lng: selectedMission.lng, label: selectedMission.token, color: 'orange' },
        ]}
        interactive={false}
      />

      <DestinationCard
        token={selectedMission.token}
        status={selectedMission.status}
        lat={selectedMission.lat}
        lng={selectedMission.lng}
      />
    </div>
  );
}
