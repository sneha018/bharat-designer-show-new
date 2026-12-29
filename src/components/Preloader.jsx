import React, { useEffect, useState } from 'react';
/* the same logo as the menu */
import logo from '../assets/images/bharat-logo.png';

/* ═════ SETTINGS ═════ */
const MIN_TIME = 1900; // shortest time on screen (milliseconds)
const MAX_TIME = 4000; // never longer than this, even on slow internet
const FADE_TIME = 600;
const ONCE_PER_VISIT = true; // true = first page of a visit and on refresh, false = every page load

const KEY = 'bds-loader-seen';

function alreadySeen() {
  if (!ONCE_PER_VISIT) return false;
  try {
    /* a refresh (F5) always shows the loader again */
    if (performance.getEntriesByType('navigation')[0]?.type === 'reload') return false;
    return sessionStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
}

function Preloader(props) {
  /* 'show' → 'leave' (fading) → 'done' (removed) */
  const [step, setStep] = useState(() => (alreadySeen() ? 'done' : 'show'));

  /* leave when the page has loaded, but not before MIN_TIME or after MAX_TIME */
  useEffect(() => {
    if (step !== 'show') return undefined;
    let minPassed = false;
    let loaded = document.readyState === 'complete';
    const leave = () => {
      try {
        sessionStorage.setItem(KEY, '1');
      } catch {
        /* private window: the loader just shows again */
      }
      setStep('leave');
    };
    const onLoad = () => {
      loaded = true;
      if (minPassed) leave();
    };
    const minTimer = setTimeout(() => {
      minPassed = true;
      if (loaded) leave();
    }, MIN_TIME);
    const maxTimer = setTimeout(leave, MAX_TIME);
    window.addEventListener('load', onLoad);
    return () => {
      clearTimeout(minTimer);
      clearTimeout(maxTimer);
      window.removeEventListener('load', onLoad);
    };
  }, [step]);

  useEffect(() => {
    if (step !== 'leave') return undefined;
    const t = setTimeout(() => setStep('done'), FADE_TIME);
    return () => clearTimeout(t);
  }, [step]);

  /* tell App.jsx that the loader is finished, whatever name it uses for that function
     (onComplete, onFinish, setLoading ...) */
  useEffect(() => {
    if (step !== 'done') return;
    Object.values(props).forEach((fn) => {
      if (typeof fn === 'function') fn(false);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  /* the page behind does not scroll while the loader is up */
  useEffect(() => {
    if (step !== 'show') return undefined;
    const before = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = before;
    };
  }, [step]);

  if (step === 'done') return null;

  return (
    <div
      role="status"
      aria-label="Loading Bharat Designer Show"
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-black"
      style={{ opacity: step === 'leave' ? 0 : 1, transition: `opacity ${FADE_TIME}ms ease`, pointerEvents: step === 'leave' ? 'none' : 'auto' }}
    >
      <style>{`
        @keyframes ld-reveal { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0 0 0 0); } }
        @keyframes ld-line { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        .ld-logo { animation: ld-reveal ${MIN_TIME - 300}ms cubic-bezier(.65,0,.35,1) both; }
        .ld-line { transform-origin: left; animation: ld-line ${MIN_TIME - 300}ms cubic-bezier(.65,0,.35,1) both; background-image: linear-gradient(115deg, #8a5c10 0%, #b98320 22%, #f3d568 50%, #c99824 76%, #8f6212 100%); }
        @media (prefers-reduced-motion: reduce) { .ld-logo, .ld-line { animation: none; } }
      `}</style>

      {/* a faint logo, and the bright one filling in from left to right */}
      <div className="relative">
        <img src={logo} alt="" className="h-28 w-auto max-w-[78vw] object-contain opacity-20 md:h-40" />
        <img src={logo} alt="" className="ld-logo absolute inset-0 h-full w-full object-contain" />
      </div>
      <div className="mt-9 h-[2px] w-44 bg-white/15 md:mt-11 md:w-60">
        <div className="ld-line h-full w-full" />
      </div>
    </div>
  );
}

export default Preloader;