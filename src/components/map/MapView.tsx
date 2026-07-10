import { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from 'react-leaflet';
import { Target } from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface MapViewProps {
  onMapClick?: (lat: number, lng: number) => void;
  center?: [number, number];
  zoom?: number;
  markers?: { lat: number; lng: number; label?: string; color?: 'orange' | 'blue' }[];
  interactive?: boolean;
  instant?: boolean;
}

function MapClickHandler({ onMapClick }: { onMapClick?: (lat: number, lng: number) => void }) {
  useMapEvents({
    click: (e) => {
      if (onMapClick) {
        onMapClick(e.latlng.lat, e.latlng.lng);
      }
    },
  });
  return null;
}

function MapCenterUpdater({ center, zoom, instant }: { center: [number, number]; zoom: number; instant?: boolean }) {
  const map = useMap();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return; // Skip initial mount — MapContainer handles initial position
    }
    if (instant) {
      map.setView(center, zoom);
    } else {
      map.flyTo(center, zoom, { duration: 0.5 });
    }
  }, [center, zoom, map, instant]);
  return null;
}

function RecenterButton({ center, zoom }: { center: [number, number]; zoom: number }) {
  const map = useMap();
  const handleClick = () => {
    map.flyTo(center, zoom, { duration: 0.5 });
  };
  return (
    <div className="leaflet-bottom leaflet-right" style={{ marginBottom: '80px' }}>
      <button
        onClick={handleClick}
        className="leaflet-control-recenter"
        title="Recenter to target"
      >
        <Target size={18} />
      </button>
    </div>
  );
}

function createCustomIcon(color: 'orange' | 'blue', label?: string) {
  const pinColor = color === 'blue' ? '#4f5b7c' : '#d83900';
  const svg = `
    <svg width="32" height="42" viewBox="0 0 32 42" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 0C7.163 0 0 7.163 0 16c0 12 16 26 16 26s16-14 16-26C32 7.163 24.837 0 16 0z" fill="${pinColor}"/>
      <circle cx="16" cy="16" r="7" fill="white" fill-opacity="0.9"/>
    </svg>
  `;
  const labelHtml = label
    ? `<div style="position:absolute;bottom:-24px;left:50%;transform:translateX(-50%);background:white;border:1px solid #926f66;padding:2px 8px;font-family:monospace;font-size:10px;color:#0b1c30;white-space:nowrap;border-radius:2px;">${label}</div>`
    : '';

  return L.divIcon({
    html: `<div style="position:relative;display:flex;flex-direction:column;align-items:center;">${svg}${labelHtml}</div>`,
    className: 'custom-marker',
    iconSize: [32, 42],
    iconAnchor: [16, 42],
  });
}

export function MapView({ onMapClick, center = [27.4844, -29.3134], zoom = 12, markers = [], interactive = true, instant = false }: MapViewProps) {
  return (
    <MapContainer
      center={center}
      zoom={zoom}
      className="absolute inset-0 z-0"
      zoomControl={true}
      attributionControl={true}
    >
      <TileLayer
        attribution='&copy; Esri &mdash; Sources: Esri, Maxar, Earthstar Geographics'
        url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
      />
      <TileLayer
        url="https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}"
        opacity={0.7}
      />
      {interactive && onMapClick && <MapClickHandler onMapClick={onMapClick} />}
      <MapCenterUpdater center={center} zoom={zoom} instant={instant} />
      <RecenterButton center={center} zoom={zoom} />
      {markers.map((m, i) => (
        <Marker
          key={i}
          position={[m.lat, m.lng]}
          icon={createCustomIcon(m.color || 'orange', m.label)}
        />
      ))}
    </MapContainer>
  );
}
