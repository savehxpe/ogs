interface DestinationCardProps {
  token: string;
  status: string;
  lat: number;
  lng: number;
  onClose?: () => void;
}

export function DestinationCard({ token, status, lat, lng, onClose }: DestinationCardProps) {
  return (
    <div className="absolute bottom-20 md:bottom-8 left-4 md:left-auto md:right-8 right-4 z-30 bg-inverse-surface text-inverse-on-surface border border-outline-variant shadow-[0_4px_12px_rgba(0,0,0,0.4)] flex flex-col p-5 gap-3 w-auto md:w-[380px] rounded-lg">
      {/* Header */}
      <div className="flex justify-between items-start border-b border-secondary-fixed-dim/20 pb-2">
        <h2 className="font-headline text-[20px] font-semibold text-inverse-on-surface uppercase leading-[28px]">
          Destination Details
        </h2>
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary-container">adjust</span>
          {onClose && (
            <button onClick={onClose} className="text-secondary-fixed-dim hover:text-inverse-on-surface transition-colors">
              <span className="material-symbols-outlined">close</span>
            </button>
          )}
        </div>
      </div>

      {/* Data Readouts Grid */}
      <div className="grid grid-cols-2 gap-3 py-1">
        <div className="bg-on-secondary-fixed-variant/30 border border-outline-variant/20 p-2 flex flex-col rounded-sm">
          <span className="font-mono text-[12px] font-bold tracking-[0.05em] text-secondary-fixed-dim mb-1 uppercase">
            Target Token
          </span>
          <span className="font-mono text-[14px] font-medium text-inverse-on-surface truncate">
            {token}
          </span>
        </div>
        <div className="bg-on-secondary-fixed-variant/30 border border-outline-variant/20 p-2 flex flex-col rounded-sm">
          <span className="font-mono text-[12px] font-bold tracking-[0.05em] text-secondary-fixed-dim mb-1 uppercase">
            Status
          </span>
          <span className="font-mono text-[14px] font-medium text-primary-container">
            {status}
          </span>
        </div>
        <div className="col-span-2 bg-on-secondary-fixed-variant/30 border border-outline-variant/20 p-2 flex flex-col rounded-sm">
          <span className="font-mono text-[12px] font-bold tracking-[0.05em] text-secondary-fixed-dim mb-1 uppercase">
            Geospatial Coordinates
          </span>
          <span className="font-mono text-[14px] font-medium text-inverse-on-surface tracking-wider">
            {lat.toFixed(4)}&deg; S, {lng.toFixed(4)}&deg; E
          </span>
        </div>
      </div>

      {/* Action */}
      <div className="pt-1">
        <button className="w-full bg-primary-container hover:bg-surface-tint text-on-primary-container font-mono text-[12px] font-bold tracking-[0.05em] py-4 uppercase flex justify-center items-center gap-2 transition-colors border border-outline-variant/20 rounded-sm">
          <span className="material-symbols-outlined">navigation</span>
          Open in Navigation
        </button>
      </div>
    </div>
  );
}
