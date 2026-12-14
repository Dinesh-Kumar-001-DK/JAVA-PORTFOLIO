import { useState } from 'react';
import { FiEye, FiEyeOff, FiLock, FiUnlock } from 'react-icons/fi';
import MagneticButton from '../common/MagneticButton';

export default function AdminAuthGate({ onUnlock }) {
  const expectedPin = import.meta.env.VITE_ADMIN_PIN || 'dinesh@2026';
  const [pin, setPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (pin.trim() === expectedPin) {
      setError('');
      onUnlock();
      return;
    }
    setError('Incorrect passcode. Please try again.');
  };

  return (
    <div className="mx-auto max-w-md py-10">
      <div className="bento-card p-7 sm:p-9">
        <div className="mb-5 flex items-center gap-3">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-[#5b78f6]/15 text-[#5b78f6]">
            <FiLock className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-[#5b78f6]">
              Portfolio CMS
            </p>
            <h1 className="text-xl font-semibold text-white">Admin Access</h1>
          </div>
        </div>

        <p className="mb-5 text-sm leading-relaxed text-[#9f9f9f]">
          Enter your admin passcode to manage your resume document, about bio, CGPA, projects, and certificate links.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="admin-pin" className="mb-1.5 block text-xs font-medium text-[#9f9f9f]">
              Passcode
            </label>
            <div className="relative">
              <input
                id="admin-pin"
                type={showPin ? 'text' : 'password'}
                value={pin}
                onChange={(event) => setPin(event.target.value)}
                placeholder="Enter admin passcode"
                className="w-full rounded-2xl border border-white/10 bg-[#141414] px-4 py-3 pr-11 text-sm text-white placeholder-[#676767] focus:border-[#5b78f6] focus:outline-none"
                autoFocus
              />
              <button
                type="button"
                onClick={() => setShowPin((prev) => !prev)}
                aria-label={showPin ? 'Hide passcode' : 'Show passcode'}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9f9f9f] hover:text-white"
              >
                {showPin ? <FiEyeOff className="h-4 w-4" /> : <FiEye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {error && (
            <p role="alert" className="text-xs font-medium text-rose-400">
              {error}
            </p>
          )}

          <MagneticButton type="submit" className="w-full py-3">
            <FiUnlock className="h-4 w-4" />
            Unlock Admin Dashboard
          </MagneticButton>

          {!import.meta.env.VITE_ADMIN_PIN && (
            <p className="text-center text-[11px] text-[#676767]">
              Default passcode: <code className="text-[#9f9f9f]">dinesh@2026</code> (override via{' '}
              <code>VITE_ADMIN_PIN</code>)
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
