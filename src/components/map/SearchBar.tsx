import { useState } from 'react';

interface SearchBarProps {
  onDecode: (token: string) => void;
}

export function SearchBar({ onDecode }: SearchBarProps) {
  const [token, setToken] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (token.trim()) {
      onDecode(token.trim().toUpperCase());
    }
  };

  return (
    <div className="absolute top-8 left-1/2 -translate-x-1/2 w-[90%] max-w-2xl z-30">
      <form onSubmit={handleSubmit} className="bg-inverse-surface border-2 border-outline-variant rounded-sm flex items-center p-1 focus-within:border-primary-container transition-colors">
        <div className="p-2 flex items-center justify-center">
          <span className="material-symbols-outlined text-secondary-fixed-dim">search</span>
        </div>
        <input
          className="flex-1 bg-transparent border-none outline-none font-mono text-[14px] font-medium text-inverse-on-surface placeholder:text-secondary-fixed-dim px-2 tracking-wider"
          placeholder="ENTER OAT TOKEN..."
          type="text"
          value={token}
          onChange={(e) => setToken(e.target.value)}
        />
        <button
          type="submit"
          className="bg-primary-container text-on-primary-container px-4 py-2 font-mono text-[12px] font-bold uppercase tracking-[0.05em] hover:bg-surface-tint transition-colors rounded-sm"
        >
          Decode
        </button>
      </form>
      <div className="mt-2 flex gap-2 items-center font-mono text-[10px] tracking-[0.05em] text-secondary-fixed-dim opacity-80">
        <span className="w-2 h-2 bg-primary-container rounded-full animate-ping" />
        SIGNAL LOCKED
      </div>
    </div>
  );
}
