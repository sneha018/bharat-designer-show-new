import React from 'react';
import { createPortal } from 'react-dom';
import Meta from '../components/Meta.jsx';

/* ═══════════════════════════════ PHOTOS ═══════════════════════════════
   Files live in public/gallery as gal1.JPG, gal2.JPG ... To add more, drop in gal65.JPG,
   gal66.JPG and so on, then change this one number to the last one. */
const LAST_PHOTO = 64;

/* to show another photo in place of one: its number, then the photo to show instead */
const SWAP = { 6: '/hero/sbb3.JPG' };

/* the photos that drift across the banner (any numbers from the list above) */
const BANNER = [1, 7, 14, 21, 28, 35, 42, 49, 56, 63];

/* Google Drive video ids, e.g. ['1AbC...', '1DeF...']. A Videos button shows once there is at least one. */
const VIDEOS = [];

const PHOTOS = Array.from({ length: LAST_PHOTO }, (_, i) => i + 1);
const ENDINGS = ['JPG', 'jpg', 'jpeg', 'JPEG', 'png', 'webp']; // tried in this order if a file has another ending
const START_RATIO = 2 / 3; // assumed shape until a photo has loaded

const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* One gallery photo. Finds the right file ending by itself and reports its shape once loaded. */
function Photo({ n, onShape, onMissing, className = '', ...rest }) {
  const [e, setE] = React.useState(0);
  const [ready, setReady] = React.useState(false);
  return (
    <img
      {...rest}
      src={SWAP[n] || `/gallery/gal${n}.${ENDINGS[e]}`}
      draggable="false"
      onLoad={(ev) => {
        setReady(true);
        onShape?.(n, ev.currentTarget.naturalWidth / ev.currentTarget.naturalHeight);
      }}
      onError={() => (!SWAP[n] && e < ENDINGS.length - 1 ? setE(e + 1) : onMissing?.(n))}
      className={`${className} ${ready ? 'opacity-100' : 'opacity-0'}`}
    />
  );
}

/* Places photos in full rows, each at its own shape, so nothing is cropped and both edges stay straight. */
function layout(list, shapes, width) {
  const gap = width < 640 ? 6 : 10;
  const goal = width < 640 ? 270 : width < 1100 ? 360 : 440;
  const boxes = [];
  let row = [];
  let sum = 0;
  let top = 0;
  const place = (h, full) => {
    const used = row.reduce((t, n) => t + shapes[n] * h, 0) + gap * (row.length - 1);
    let left = full ? 0 : (width - used) / 2;
    row.forEach((n) => {
      boxes.push({ n, left, top, width: shapes[n] * h, height: h });
      left += shapes[n] * h + gap;
    });
    top += h + gap;
    row = [];
    sum = 0;
  };
  list.forEach((n) => {
    row.push(n);
    sum += shapes[n];
    const h = (width - gap * (row.length - 1)) / sum;
    if (h <= goal * 1.12) place(h, true);
  });
  if (row.length) {
    const h = (width - gap * (row.length - 1)) / sum;
    place(Math.min(h, goal * 1.12), false);
  }
  return { boxes, height: Math.max(0, top - gap) };
}

/* ═══════════════════════════════ FULL VIEW ═══════════════════════════════ */

function Viewer({ list, at, setAt, close }) {
  const box = React.useRef(null);
  const x0 = React.useRef(null);
  const n = list[at];
  const go = React.useCallback((d) => setAt((i) => (i + d + list.length) % list.length), [list.length, setAt]);

  React.useEffect(() => {
    const before = document.activeElement;
    const scroll = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    box.current?.querySelector('button')?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = scroll;
      before?.focus?.({ preventScroll: true });
    };
  }, []);

  React.useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === 'Tab') {
        const f = Array.from(box.current.querySelectorAll('button'));
        e.preventDefault();
        f[(f.indexOf(document.activeElement) + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [close, go]);

  const btn = 'flex h-12 w-12 items-center justify-center text-2xl text-white transition-colors hover:text-[#f5d35e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f5d35e]';
  return createPortal(
    <div
      ref={box}
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${at + 1} of ${list.length}`}
      className="gl-view fixed inset-0 z-[1000] flex flex-col bg-black text-white"
      onTouchStart={(e) => {
        x0.current = e.touches.length === 1 ? e.touches[0].clientX : null;
      }}
      onTouchEnd={(e) => {
        if (x0.current === null) return;
        const d = e.changedTouches[0].clientX - x0.current;
        if (Math.abs(d) > 45) go(d < 0 ? 1 : -1);
        x0.current = null;
      }}
    >
      <div className="flex items-center justify-between px-4 py-2 md:px-8">
        <p className="text-base font-semibold tabular-nums" aria-live="polite">
          {at + 1} <span className="font-normal text-white/60">of {list.length}</span>
        </p>
        <button type="button" onClick={close} aria-label="Close" className={btn}>
          ✕
        </button>
      </div>
      <div className="relative min-h-0 flex-1" onClick={(e) => e.target === e.currentTarget && close()}>
        <Photo key={n} n={n} alt={`Bharat Designer Show, photo ${at + 1}`} className="pointer-events-none absolute inset-0 h-full w-full object-contain transition-opacity duration-300" />
      </div>
      <div className="flex items-center justify-center gap-6 py-2">
        <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className={btn}>
          ←
        </button>
        <button type="button" onClick={() => go(1)} aria-label="Next photo" className={btn}>
          →
        </button>
      </div>
    </div>,
    document.body
  );
}

/* ═══════════════════════════════ PAGE ═══════════════════════════════ */

function GalleryPage() {
  const [shapes, setShapes] = React.useState(() => Object.fromEntries(PHOTOS.map((n) => [n, START_RATIO])));
  const [missing, setMissing] = React.useState([]);
  const [at, setAt] = React.useState(null);
  const [tab, setTab] = React.useState('photos');
  const [width, setWidth] = React.useState(0);
  const [still] = React.useState(reducedMotion);
  const wall = React.useRef(null);

  React.useLayoutEffect(() => {
    if (!wall.current) return undefined;
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
    ro.observe(wall.current);
    return () => ro.disconnect();
  }, [tab]);

  const onShape = React.useCallback((n, r) => setShapes((s) => (Math.abs(s[n] - r) < 0.004 ? s : { ...s, [n]: r })), []);
  const onMissing = React.useCallback((n) => setMissing((m) => (m.includes(n) ? m : [...m, n])), []);
  const close = React.useCallback(() => setAt(null), []);

  const list = React.useMemo(() => PHOTOS.filter((n) => !missing.includes(n)), [missing]);
  const { boxes, height } = React.useMemo(() => (width ? layout(list, shapes, width) : { boxes: [], height: 0 }), [list, shapes, width]);
  const banner = BANNER.filter((n) => list.includes(n));

  const strip = (copy) => (
    <div className="flex shrink-0 gap-2 pr-2 md:gap-3 md:pr-3" aria-hidden={copy ? 'true' : undefined}>
      {banner.map((n) => (
        <button
          key={n}
          type="button"
          tabIndex={copy ? -1 : 0}
          onClick={() => setAt(list.indexOf(n))}
          aria-label={`Open photo ${n}`}
          className="gl-shot relative h-[min(56svh,560px)] shrink-0 overflow-hidden bg-[#111]"
          style={{ aspectRatio: shapes[n] }}
        >
          <Photo n={n} alt="" onShape={onShape} onMissing={onMissing} className="h-full w-full object-cover" />
        </button>
      ))}
    </div>
  );

  return (
    <>
      <Meta title="Gallery | Bharat Designer Show" description="Photos from the Bharat Designer Show runway: the designers, the models and the big moments." />

      <style>{`
        @keyframes gl-drift { to { transform: translate3d(-50%,0,0); } }
        @keyframes gl-rise { from { transform: translateY(105%); } to { transform: none; } }
        @keyframes gl-in { from { opacity: 0; } to { opacity: 1; } }
        .gl-drift { animation: gl-drift 70s linear infinite; }
        .gl-band:hover .gl-drift, .gl-band:focus-within .gl-drift { animation-play-state: paused; }
        .gl-rise { display: block; overflow: hidden; }
        .gl-rise > span { display: block; animation: gl-rise 1s cubic-bezier(.16,1,.3,1) .1s both; }
        .gl-shot { cursor: zoom-in; }
        .gl-shot img { transition: opacity .6s ease, transform .9s cubic-bezier(.16,1,.3,1); }
        .gl-shot:hover img { transform: scale(1.04); }
        .gl-shot:focus-visible { outline: 3px solid #f5d35e; outline-offset: -3px; }
        .gl-view { animation: gl-in .25s ease both; }
        @media (prefers-reduced-motion: reduce) {
          .gl-drift, .gl-rise > span, .gl-view { animation: none; }
          .gl-shot img { transition: none; }
          .gl-band { overflow-x: auto; }
        }
      `}</style>

      <main className="bg-black text-white">
        {/* ═════ BANNER: the title, then the photos drifting past ═════ */}
        <section className="overflow-hidden pt-24 md:pt-32">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3 px-4 pb-6 md:px-10 md:pb-8">
            <h1 className="text-[clamp(3.6rem,min(12vw,19svh),10.5rem)] font-bold uppercase leading-[0.86] tracking-tighter">
              <span className="gl-rise">
                <span>Gallery</span>
              </span>
            </h1>
            <p className="max-w-[17rem] text-base leading-relaxed text-white/75 md:pb-2 md:text-lg">
              The looks, the lights and the <span className="text-[#f5d35e]">Bharat Designer Show</span> runway.
            </p>
          </div>
          <div className="gl-band">
            <div className="gl-drift flex w-max">
              {strip(false)}
              {still ? null : strip(true)}
            </div>
          </div>
        </section>

        {/* ═════ ALL PHOTOS ═════ */}
        <section aria-label="All photos" className="px-1.5 pb-20 pt-14 sm:px-2.5 md:px-10 md:pb-28 md:pt-20">
          {VIDEOS.length ? (
            <div className="mb-8 flex gap-3 px-2.5 md:px-0">
              {['photos', 'videos'].map((t) => (
                <button
                  key={t}
                  type="button"
                  aria-pressed={tab === t}
                  onClick={() => setTab(t)}
                  className={`rounded-full px-7 py-3 text-sm font-semibold capitalize transition-colors ${tab === t ? 'bg-[#f5d35e] text-black' : 'border border-white/30 hover:border-[#f5d35e] hover:text-[#f5d35e]'}`}
                >
                  {t}
                </button>
              ))}
            </div>
          ) : null}

          {tab === 'photos' ? (
            <div ref={wall} className="relative" style={{ height }}>
              {boxes.map((b) => (
                <button
                  key={b.n}
                  type="button"
                  onClick={() => setAt(list.indexOf(b.n))}
                  aria-label={`Open photo ${b.n}`}
                  className="gl-shot absolute overflow-hidden bg-[#111]"
                  style={{ left: b.left, top: b.top, width: b.width, height: b.height }}
                >
                  <Photo n={b.n} alt={`Bharat Designer Show, photo ${b.n}`} loading="lazy" decoding="async" onShape={onShape} onMissing={onMissing} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-1.5 sm:gap-2.5 md:grid-cols-3 lg:grid-cols-4">
              {VIDEOS.map((id, i) => (
                <iframe key={id} src={`https://drive.google.com/file/d/${id}/preview`} title={`Bharat Designer Show, video ${i + 1}`} loading="lazy" allow="autoplay; fullscreen" allowFullScreen className="aspect-[9/16] w-full border-0 bg-[#111]" />
              ))}
            </div>
          )}
        </section>
      </main>

      {at !== null && list.length ? <Viewer list={list} at={Math.min(at, list.length - 1)} setAt={setAt} close={close} /> : null}
    </>
  );
}

export default GalleryPage;