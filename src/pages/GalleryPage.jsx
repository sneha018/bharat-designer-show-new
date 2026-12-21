import React, { useEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Meta from '../components/Meta.jsx';

import g1 from '../assets/videos/g1.mp4';
import season1HeroImg from '../assets/images/hero/230A1957.jpg';
import season2Img from '../assets/images/season2/IMG_5236.JPG';
import season3AboutImg from '../assets/images/bds-aboutus.webp';
import aboutRunwayImg from '../assets/images/hero/230A1927.jpg';

import moment1 from '../assets/images/Image-329.jpg';
import moment2 from '../assets/images/Image-752.jpg';
import moment3 from '../assets/images/img000.jpg';
import moment4 from '../assets/images/Image-182.jpg';
import moment5 from '../assets/images/Image-183.jpg';
import moment6 from '../assets/images/Image-330.jpg';
import moment7 from '../assets/images/Image-331.jpg';
import moment8 from '../assets/images/Image-332.jpg';
import moment9 from '../assets/images/Image-178.jpg';
import moment10 from '../assets/images/Image-189.jpg';

const DRIVE_VIDEO_LINKS = [
  'https://drive.google.com/file/d/1OU2cdgOPDitVo6eyYKaFe_VS06T8BeAl/view?usp=sharing',
  'https://drive.google.com/file/d/1aescL-mdYxS70Gwk6yg2_5A_-kG-6E02/view?usp=sharing',
  'https://drive.google.com/file/d/1LRW_UiaqtRREjZZIAmF7r2RGuX3dHr7S/view?usp=sharing',
  'https://drive.google.com/file/d/17xvF-9fCNyFQp5YV_BEQwA1E9SbK3Nzh/view?usp=sharing',
  'https://drive.google.com/file/d/1MC4HFtHscsGziQNYA-cQy0LXMrxo_euG/view?usp=sharing',
  'https://drive.google.com/file/d/1f7qj6y42nenV_1USwEkQC-2NixgAAdwl/view?usp=sharing',
  'https://drive.google.com/file/d/1pGyTbdR28phkzbVkOymWCtvbvLCBLiCG/view?usp=sharing',
  'https://drive.google.com/file/d/1ajo5r1Zrb3pacjH70r_9Hvt-bzIANM94/view?usp=sharing',
  'https://drive.google.com/file/d/1Ua6iDvQB9Cw2nRhASq-NK1HwnRxrG0AG/view?usp=sharing',
  'https://drive.google.com/file/d/1cJQcWnq3eYWsXoqp3jjW8XWYf_GOPKqo/view?usp=sharing',
  'https://drive.google.com/file/d/1HCCmALeegazc4_96n-Ds-VkVH2zSHJ-Z/view?usp=sharing',
  'https://drive.google.com/file/d/1iQ8VeCWFuc5ut2XkVid5jJnsav2Cnuo9/view?usp=sharing',
  'https://drive.google.com/file/d/1j2sgxD7iCGNp0u1AE45helU9nn8j0RUt/view?usp=sharing',
];

const heroImages = [
  '/hero/s3r6.JPG',
  '/hero/s3r2.JPG',
  '/hero/s3r1.JPG',
  '/hero/s3a.JPG',
  '/hero/IMG_6336.JPG',
  '/hero/IMG_6336 (1).JPG',
  '/hero/230A2025.JPG',
  '/hero/230A1992.JPG',
  '/hero/230A1957.jpg',
  '/hero/230A1927.jpg',
  '/hero/230A1923.jpg',
  '/hero/230A1849.JPG',
  '/hero/230A1374.jpg',
  '/hero/230A1252.JPG',
  '/hero/8C7A8080.JPG',
  '/hero/_Y7A7866.JPG',
  '/hero/_Y7A7857.JPG',
  '/hero/_Y7A7582 Copy.jpg',
  '/hero/_Y7A7483.JPG',
  '/hero/_Y7A7433.JPG',
  '/hero/_Y7A7126.jpg',
  '/hero/_Y7A7029.JPG',
  '/hero/_Y7A7024.JPG',
  '/hero/season31.JPG',
  '/hero/sc1.JPG',
  '/hero/sbb4.JPG',
  '/hero/sbb3.JPG',
  '/hero/sbb1.JPG',
  '/hero/sb10.JPG',
  '/hero/sb8.JPG',
  '/hero/sb7.JPG',
  '/hero/sb6.JPG',
  '/hero/sb5.JPG',
  '/hero/sb3.JPG',
  '/hero/sb2.JPG',
  '/hero/sb1.JPG',
  '/hero/saa9.JPG',
  '/hero/saa8.JPG',
  '/hero/saa7.JPG',
  '/hero/saa6.JPG',
  '/hero/saa5.JPG',
  '/hero/saa4.JPG',
  '/hero/saa3.JPG',
  '/hero/saa2.JPG',
  '/hero/saa1.JPG',
  '/hero/sa9.JPG',
  '/hero/sa8.JPG',
  '/hero/sa7.JPG',
  '/hero/sa6.JPG',
  '/hero/sa3.JPG',
  '/hero/sa2.JPG',
  '/hero/sa1.JPG',
  '/hero/s316.JPG',
  '/hero/s315.JPG',
  '/hero/s314.JPG',
  '/hero/s312.JPG',
  '/hero/s311.JPG',
  '/hero/s310.JPG',
  '/hero/s39.JPG',
  '/hero/s38.JPG',
  '/hero/s37.JPG',
  '/hero/s36.JPG',
  '/hero/s35.JPG',
  '/hero/s34.JPG',
  '/hero/s33.JPG',
  '/hero/s32.JPG',
].map((path) => encodeURI(path));

const EXTRA_PHOTOS = [
  ...heroImages,
  season1HeroImg,
  season2Img,
  season3AboutImg,
  aboutRunwayImg,
  moment1,
  moment2,
  moment3,
  moment4,
  moment5,
  moment6,
  moment7,
  moment8,
  moment9,
  moment10,
];

const MOSAIC_SPANS = [
  'col-span-2 row-span-2',
  '',
  '',
  'row-span-2',
  'col-span-2',
  '',
  '',
  'row-span-2',
  '',
  'col-span-2',
  '',
  '',
];

const getDriveFileId = (url = '') => {
  const match =
    url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) ||
    url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  return match ? match[1] : null;
};

const toDrivePreviewUrl = (url = '') => {
  const id = getDriveFileId(url);
  return id ? `https://drive.google.com/file/d/${id}/preview` : url;
};

const imgMods = import.meta.glob('../assets/images/ramp/*.{jpg,JPG,jpeg,JPEG,png,PNG,webp}', {
  eager: true,
  import: 'default',
});

const rampSources = Object.entries(imgMods)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, src]) => src);

const allPhotoSources = Array.from(new Set([...EXTRA_PHOTOS, ...rampSources]));

const clips = DRIVE_VIDEO_LINKS.map((driveUrl, i) => ({
  type: 'video',
  sourceType: 'drive',
  src: toDrivePreviewUrl(driveUrl),
  driveUrl,
  title: `Drive Video ${i + 1}`,
}));

const FILTERS = [
  { key: 'image', label: 'Images' },
  { key: 'video', label: 'Videos' },
];

function LazyDriveCard({ item, onExpand }) {
  const cardRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={cardRef} className="relative aspect-[4/5] w-full overflow-hidden bg-black">
      {isVisible ? (
        <iframe
          src={item.src}
          title={item.title}
          loading="lazy"
          className="h-full w-full border-0"
          allow="autoplay; fullscreen"
          allowFullScreen
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-zinc-950 text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#D4AF37]/30 border-t-[#D4AF37]" />
          <span className="mt-3 text-[11px] uppercase tracking-[0.2em] text-white/50">
            Loading video...
          </span>
        </div>
      )}

      <button
        type="button"
        onClick={onExpand}
        aria-label={`Expand ${item.title}`}
        className="bds-gold-bg absolute bottom-3 right-3 z-10 rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-black shadow-lg transition hover:brightness-110"
      >
        Fullscreen View
      </button>
    </div>
  );
}

function useContinuousScrollMotion() {
  const pageRef = React.useRef(null);
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = null;

    const updateMotion = () => {
      const vh = window.innerHeight || 1;
      const docHeight = document.documentElement.scrollHeight - vh;
      const scrollY = window.scrollY;

      setProgress(
        docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0
      );

      const items = document.querySelectorAll('[data-scroll-item]');
      items.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const speed = parseFloat(el.getAttribute('data-speed') || '0.06');
        const axis = el.getAttribute('data-axis') || 'y';
        const centerOffset = rect.top + rect.height * 0.5 - vh * 0.5;
        const clamped = Math.max(-vh, Math.min(vh, centerOffset));
        const shift = -clamped * speed;

        if (axis === 'x') {
          el.style.transform = `translate3d(${shift.toFixed(1)}px, 0, 0)`;
        } else {
          el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
        }
      });

      rafId = null;
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateMotion);
      }
    };

    updateMotion();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return { pageRef, progress };
}

function GalleryPage() {
  const containerRef = useRef(null);
  const { pageRef, progress } = useContinuousScrollMotion();

  const [filter, setFilter] = useState('image'); // 'image' | 'video'
  const [brokenSrcs, setBrokenSrcs] = useState(() => new Set());
  const [open, setOpen] = useState(null);
  const [visibleCount, setVisibleCount] = useState(32);
  const touchX = useRef(0);

  const validPhotos = useMemo(
    () =>
      allPhotoSources
        .filter((src) => !brokenSrcs.has(src))
        .map((src, i) => ({
          type: 'image',
          src,
          title: `Gallery photo ${i + 1}`,
        })),
    [brokenSrcs]
  );

  const fullList = filter === 'video' ? clips : validPhotos;
  const list = useMemo(() => fullList.slice(0, visibleCount), [fullList, visibleCount]);
  const cur = open !== null ? fullList[open] : null;

  const handleImageError = (src) => {
    setBrokenSrcs((prev) => {
      if (prev.has(src)) return prev;
      const next = new Set(prev);
      next.add(src);
      return next;
    });
  };

  const step = (d) =>
    setOpen((v) => (v === null ? v : (v + d + fullList.length) % fullList.length));

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.from('.b-sub', { opacity: 0, x: -20, duration: 0.8, ease: 'power2.out' })
        .from('.b-title', { opacity: 0, y: 30, duration: 1, ease: 'power3.out' }, '-=0.4')
        .from('.b-line', { scaleY: 0, transformOrigin: 'top', duration: 0.8 }, '-=0.5');
    }, containerRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (open === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, fullList.length]);

  const setRefs = (el) => {
    containerRef.current = el;
    pageRef.current = el;
  };

  return (
    <>
      <Meta
        title="Event Gallery | Bharat Designer Show"
        description="Explore the official gallery of the Bharat Designer Show."
      />

      <style>{`
        .bds-gold-bg {
          background-image: linear-gradient(115deg, #6e470b 0%, #9e6b14 22%, #f5d35e 48%, #c99824 72%, #7d520d 100%);
        }
        .bds-gold-text {
          background-image: linear-gradient(115deg, #9c6a13 0%, #f7dc72 48%, #c59320 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        .bds-gold-border {
          border-color: rgba(217, 167, 56, 0.45);
        }

        [data-scroll-item] {
          transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1);
          will-change: transform;
        }

        @keyframes bds-g-in {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: none; }
        }
        .bds-g-card {
          animation: bds-g-in 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both;
        }

        @media (prefers-reduced-motion: reduce) {
          [data-scroll-item] { transform: none !important; transition: none !important; }
          .bds-g-card { animation: none; }
        }
      `}</style>

      {/* Top Scroll Progress Line */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] bg-white/10">
        <div
          className="bds-gold-bg h-full transition-[width] duration-100 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <main ref={setRefs} className="min-h-screen overflow-hidden bg-black text-white">
        {/* --- Dynamic Video Banner --- */}
        <section className="relative flex h-[70vh] items-end overflow-hidden pb-20 md:h-[85vh]">
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            className="absolute left-0 top-0 h-full w-full object-cover opacity-60"
          >
            <source src={g1} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />

          <div
            data-scroll-item
            data-speed="0.05"
            className="container relative z-10 mx-auto px-8 md:px-16"
          >
            <h4 className="bds-gold-text b-sub mb-4 text-[10px] font-bold uppercase tracking-[0.6em] md:text-xs">
              Creative Visionaries
            </h4>
            <div className="b-title">
              <h1 className="text-6xl font-bold uppercase leading-[0.85] tracking-tighter md:text-9xl">
                EVENT
              </h1>
              <h1
                className="text-6xl font-bold uppercase leading-[0.85] tracking-tighter text-transparent md:text-9xl"
                style={{ WebkitTextStroke: '1px #e8be48' }}
              >
                GALLERY
              </h1>
            </div>
            <div className="b-line bds-gold-bg mt-8 ml-2 h-16 w-[2px]" />
          </div>
        </section>

        {/* --- Filter Bar --- */}
        <div className="sticky top-16 z-40 border-y border-[#D4AF37]/25 bg-black/85 backdrop-blur-md md:top-20">
          <div
            className="mx-auto flex max-w-screen-2xl gap-3 overflow-x-auto px-6 py-4 sm:px-10 lg:px-16"
            style={{ scrollbarWidth: 'none' }}
          >
            {FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => {
                  setFilter(f.key);
                  setOpen(null);
                  setVisibleCount(32);
                }}
                aria-pressed={filter === f.key}
                className={`shrink-0 rounded-full border px-6 py-2.5 text-xs font-bold uppercase tracking-[0.2em] transition ${
                  filter === f.key
                    ? 'border-[#D4AF37] bg-[#D4AF37] text-black'
                    : 'border-[#D4AF37]/50 text-[#D4AF37] hover:bg-[#D4AF37]/15'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* --- Gallery Section --- */}
        {filter === 'video' ? (
          <section className="image-grid-section mx-auto max-w-screen-2xl px-6 py-16 sm:px-10 lg:px-16">
            {list.length === 0 ? (
              <p className="text-white/60">No media items available.</p>
            ) : (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {list.map((item, i) => (
                  <div
                    key={`${item.type}-${item.src}-${i}`}
                    style={{ animationDelay: `${(i % 8) * 40}ms` }}
                    className="bds-gold-border bds-g-card group relative w-full overflow-hidden border bg-zinc-950"
                  >
                    <LazyDriveCard item={item} onExpand={() => setOpen(i)} />
                  </div>
                ))}
              </div>
            )}
          </section>
        ) : (
          <section className="image-grid-section mx-auto max-w-7xl px-3 py-16 md:px-6 md:py-24">
            {list.length === 0 ? (
              <p className="text-white/60">No media items available.</p>
            ) : (
              <>
                <div className="grid auto-rows-[150px] grid-flow-dense grid-cols-2 gap-2 sm:auto-rows-[190px] md:auto-rows-[210px] md:grid-cols-4 md:gap-3">
                  {list.map((item, i) => {
                    const spanClass = MOSAIC_SPANS[i % MOSAIC_SPANS.length];
                    return (
                      <div
                        key={`${item.type}-${item.src}-${i}`}
                        style={{ animationDelay: `${(i % 8) * 40}ms` }}
                        className={`bds-gold-border bds-g-card group relative overflow-hidden rounded-xl border bg-zinc-950 ${spanClass}`}
                      >
                        <button
                          type="button"
                          onClick={() => setOpen(i)}
                          aria-label={`Open ${item.title}`}
                          className="block h-full w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f5d35e]"
                        >
                          <img
                            src={item.src}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            onError={() => handleImageError(item.src)}
                            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                          />
                        </button>
                      </div>
                    );
                  })}
                </div>

                {visibleCount < fullList.length && (
                  <div className="mt-12 flex justify-center">
                    <button
                      type="button"
                      onClick={() => setVisibleCount((prev) => prev + 32)}
                      className="bds-gold-border rounded-full border px-8 py-3 text-xs font-bold uppercase tracking-[0.25em] text-[#f5d35e] transition hover:bg-[#c99824] hover:text-black"
                    >
                      Load More
                    </button>
                  </div>
                )}
              </>
            )}
          </section>
        )}
      </main>

      {/* --- Lightbox (Photos and Drive Videos) --- */}
      {cur && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery viewer"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 px-4"
          onClick={() => setOpen(null)}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
          }}
        >
          <div className="absolute inset-x-0 top-0 flex items-center justify-between px-5 py-4 text-sm text-white/70">
            <span className="font-serif text-xl text-[#D4AF37]">
              {String(open + 1).padStart(2, '0')} / {String(fullList.length).padStart(2, '0')}
            </span>

            <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
              {cur.type === 'video' && cur.driveUrl && (
                <a
                  href={cur.driveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bds-gold-bg rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider text-black transition hover:brightness-110"
                >
                  Open in Drive ↗
                </a>
              )}
              <button
                type="button"
                onClick={() => setOpen(null)}
                aria-label="Close"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37] text-xl text-[#D4AF37] transition hover:bg-[#D4AF37] hover:text-black"
              >
                ✕
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            aria-label="Previous"
            className="absolute left-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[#D4AF37] bg-black/60 text-xl text-[#D4AF37] transition hover:bg-[#D4AF37] hover:text-black md:left-8"
          >
            ←
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[82vh] w-full max-w-4xl items-center justify-center"
          >
            {cur.type === 'image' ? (
              <img
                key={cur.src}
                src={cur.src}
                alt={cur.title}
                className="max-h-[82vh] max-w-[92vw] rounded-lg object-contain"
              />
            ) : (
              <iframe
                key={cur.src}
                src={cur.src}
                title={cur.title}
                className="aspect-video max-h-[80vh] w-full rounded-lg border border-[#D4AF37]/40 bg-black"
                allow="autoplay; fullscreen"
                allowFullScreen
              />
            )}
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            aria-label="Next"
            className="absolute right-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[#D4AF37] bg-black/60 text-xl text-[#D4AF37] transition hover:bg-[#D4AF37] hover:text-black md:right-8"
          >
            →
          </button>
        </div>
      )}
    </>
  );
}

export default GalleryPage;