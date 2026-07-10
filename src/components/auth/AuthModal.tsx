import { useState } from 'react';
import { useAuth } from '../../lib/auth';

interface AuthModalProps {
  onClose: () => void;
}

export function AuthModal({ onClose }: AuthModalProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { signIn, signUp } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);

    try {
      const { error } = isSignUp ? await signUp(email, password) : await signIn(email, password);
      if (error) {
        setError(error.message);
      } else {
        setSuccess(isSignUp ? 'Account created! Check your email to confirm.' : 'Signed in successfully!');
        setTimeout(onClose, 1500);
      }
    } catch (err) {
      setError('An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-on-surface/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
      <div className="bg-inverse-surface border border-outline-variant shadow-2xl w-full max-w-md rounded-lg overflow-hidden">
        {/* Header */}
        <div className="h-2 w-full bg-primary-container" />

        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-headline text-[20px] font-semibold text-inverse-on-surface uppercase leading-[28px]">
              {isSignUp ? 'Create Account' : 'Sign In'}
            </h2>
            <button
              onClick={onClose}
              className="text-secondary-fixed-dim hover:text-inverse-on-surface transition-colors"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          {error && (
            <div className="bg-error-container border border-error/20 text-on-error-container px-4 py-3 rounded-sm mb-4 font-mono text-[12px]">
              {error}
            </div>
          )}

          {success && (
            <div className="bg-primary-container/20 border border-primary-container/40 text-primary-container px-4 py-3 rounded-sm mb-4 font-mono text-[12px]">
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <label className="font-mono text-[12px] font-bold tracking-[0.05em] text-secondary-fixed-dim uppercase">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-on-surface border border-outline-variant text-inverse-on-surface px-3 py-2 rounded-sm font-mono text-[14px] focus:border-primary-container focus:outline-none transition-colors"
                placeholder="you@example.com"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-mono text-[12px] font-bold tracking-[0.05em] text-secondary-fixed-dim uppercase">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                className="bg-on-surface border border-outline-variant text-inverse-on-surface px-3 py-2 rounded-sm font-mono text-[14px] focus:border-primary-container focus:outline-none transition-colors"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary-container hover:bg-surface-tint text-on-primary-container font-mono text-[12px] font-bold tracking-[0.05em] uppercase py-3 flex items-center justify-center gap-2 transition-colors rounded-sm disabled:opacity-50 disabled:cursor-not-allowed mt-2"
            >
              {loading ? (
                <span className="animate-spin">⏳</span>
              ) : (
                <>
                  <span className="material-symbols-outlined text-[18px]">
                    {isSignUp ? 'person_add' : 'login'}
                  </span>
                  {isSignUp ? 'Create Account' : 'Sign In'}
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-outline-variant/20 text-center">
            <p className="font-mono text-[12px] text-secondary-fixed-dim">
              {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
              <button
                onClick={() => {
                  setIsSignUp(!isSignUp);
                  setError(null);
                  setSuccess(null);
                }}
                className="text-primary-container hover:text-primary-fixed-dim font-bold transition-colors"
              >
                {isSignUp ? 'Sign In' : 'Sign Up'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
