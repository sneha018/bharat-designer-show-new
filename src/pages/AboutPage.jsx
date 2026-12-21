import React from 'react';
import Meta from '../components/Meta.jsx';
import sharadPhoto from '../assets/images/members/sarth.jpg';
import aboutBanner from '../assets/images/members/dreamzproductio.jpg';
/* Imported (not "/src/..." strings) so the photos also work after `npm run build` */
import directorSharad from '../assets/images/members/shard.jpg';
import directorAnubha from '../assets/images/members/anubala.jpg';
import directorAjay from '../assets/images/members/ajay (2).jpg';

/* ═══════════════════════════════ DATA ═══════════════════════════════ */

const REGISTER_URL = '/contact'; // designer registration page (same as the home page)

const STORY = [
  'Bharat Designer Show began with a vision to bring Indian fashion and creativity together on one stage. Founded by Sharad Chaudhary, the show provides a platform for designers to present their collections and creative ideas.',
  'Inspired by India’s rich design heritage and evolving style, Bharat Designer Show celebrates the craftsmanship, people, and stories behind fashion. It brings traditional influences and contemporary expression together through its showcases.',
  'That vision continues today: to celebrate Indian designers and the creativity shaping the future of Indian fashion.',
];

const directors = [
  { name: 'Sharad Chaudhary', role: 'Founder', img: directorSharad },
  { name: 'Anubha Vashisht Chaudhary', role: 'Creative Director', img: directorAnubha },
  { name: 'Ajay Chaudhary', role: 'Director', img: directorAjay },
];

const services = [
  { number: '01', title: 'Fashion Shows', tag: 'The Runway', image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1000&q=85' },
  { number: '02', title: 'Designer Showcase', tag: 'The Designers', image: 'https://images.unsplash.com/photo-1550614000-4895a10e1bfd?auto=format&fit=crop&w=1000&q=85' },
  { number: '03', title: 'Fashion Events', tag: 'The Experience', image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1000&q=85' },
  { number: '04', title: 'Model Opportunities', tag: 'The Faces', image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1000&q=85' },
  { number: '05', title: 'Brand Collaborations', tag: 'The Partners', image: 'https://images.unsplash.com/photo-1523726491678-bf852e717f6b?auto=format&fit=crop&w=1000&q=85' },
  { number: '06', title: 'Fashion Promotion', tag: 'The Spotlight', image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=85' },
];

/* Same dates as the home page (confirmed by the client) */
const journey = [
  { no: '01', city: 'Noida Film City', when: 'Jan 2025' },
  { no: '02', city: 'Noida Film City', when: 'Oct 2025' },
  { no: '03', city: 'New Delhi', when: 'Oct 2026' },
  { no: '04', city: 'Mumbai', when: 'April · Next', next: true },
];

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E\")";

/* ═══════════════════════════════ HOOKS ═══════════════════════════════ */

function useReducedMotion() {
  const [r, setR] = React.useState(() => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  React.useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = (e) => setR(e.matches);
    mq.addEventListener?.('change', on);
    return () => mq.removeEventListener?.('change', on);
  }, []);
  return r;
}

/* One rAF loop: read all positions, then write only transform / opacity / classes */
function useScrollEngine(r, reduced) {
  React.useEffect(() => {
    let raf = null;
    let lastLit = -1;
    const update = () => {
      raf = null;
      const vh = window.innerHeight || 1;
      const docH = document.documentElement.scrollHeight - vh;

      /* READ */
      const items = reduced ? [] : Array.from(document.querySelectorAll('[data-scroll-item]'));
      const itemRects = items.map((el) => el.getBoundingClientRect());
      const heroR = r.hero.current?.getBoundingClientRect();
      const storyR = r.story.current?.getBoundingClientRect();
      const lineR = r.line.current?.getBoundingClientRect();

      /* WRITE */
      if (r.bar.current) r.bar.current.style.transform = `scaleX(${(docH > 0 ? clamp(window.scrollY / docH) : 0).toFixed(4)})`;

      /* story words light up as you read */
      if (storyR && r.words.current.length) {
        const pw = reduced ? 1 : clamp((vh * 0.82 - storyR.top) / (storyR.height + vh * 0.25));
        const lit = Math.round(pw * r.words.current.length);
        if (lit !== lastLit) {
          r.words.current.forEach((el, i) => el && el.classList.toggle('is-lit', i < lit));
          lastLit = lit;
        }
      }

      /* journey line draws across */
      if (lineR && r.lineFill.current) {
        const q = reduced ? 1 : clamp((vh * 0.85 - lineR.top) / (vh * 0.5));
        /* horizontal on desktop, vertical on phones */
        r.lineFill.current.style.transform = window.innerWidth >= 768 ? `scaleX(${q.toFixed(4)})` : `scaleY(${q.toFixed(4)})`;
        r.stops.current.forEach((el, i, arr) => el && el.classList.toggle('is-on', q >= i / Math.max(1, arr.length - 1) - 0.02));
      }

      if (reduced) return;

      items.forEach((el, i) => {
        const rect = itemRects[i];
        if (rect.bottom < -vh || rect.top > vh * 2) return;
        const speed = parseFloat(el.getAttribute('data-speed') || '0.06');
        const shift = -clamp(rect.top + rect.height / 2 - vh / 2, -vh, vh) * speed;
        el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
      });

      /* hero: banner zooms out (1.2 → 1), title lifts, letterbox bars close in */
      if (heroR) {
        const p = clamp(-heroR.top / Math.max(1, heroR.height));
        if (r.heroImg.current) r.heroImg.current.style.transform = `scale(${(1.2 - 0.2 * p).toFixed(4)}) translate3d(0, ${(p * 40).toFixed(1)}px, 0)`;
        if (r.heroText.current) {
          r.heroText.current.style.transform = `translate3d(0, ${(-p * 120).toFixed(1)}px, 0)`;
          r.heroText.current.style.opacity = clamp(1 - p * 1.4).toFixed(3);
        }
        const bars = 1 + p * 2.2;
        if (r.barTop.current) r.barTop.current.style.transform = `scaleY(${bars.toFixed(3)})`;
        if (r.barBot.current) r.barBot.current.style.transform = `scaleY(${bars.toFixed(3)})`;
        if (r.time.current) {
          const secs = p * 24;
          r.time.current.textContent = `00:00:${String(Math.floor(secs)).padStart(2, '0')}:${String(Math.floor((secs % 1) * 24)).padStart(2, '0')}`;
        }
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [r, reduced]);
}

/* [data-reveal] → .in the first time it is seen */
function useReveal() {
  React.useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      els.forEach((e) => e.classList.add('in'));
      return undefined;
    }
    const io = new IntersectionObserver(
      (list) =>
        list.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15, rootMargin: '0px 0px -5% 0px' }
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
}

/* ═══════════════════════════════ PIECES ═══════════════════════════════ */

function Chars({ text, start = 0 }) {
  return (
    <span className="bds-chars" aria-label={text}>
      {Array.from(text).map((c, i) => (
        <span key={i} aria-hidden="true" className="bds-char" style={{ transitionDelay: `${start + i * 45}ms` }}>
          {c}
        </span>
      ))}
    </span>
  );
}

function Split({ text, gold = false, italic = false, start = 0 }) {
  return text.split(' ').map((w, i) => (
    <React.Fragment key={i}>
      <span className="bds-mask">
        <span className={`bds-word ${gold ? 'bds-gold-text' : ''} ${italic ? 'italic' : ''}`} style={{ transitionDelay: `${(start + i) * 65}ms` }}>
          {w}
        </span>
      </span>{' '}
    </React.Fragment>
  ));
}

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789✦';
function Scramble({ text, className, reduced }) {
  const ref = React.useRef(null);
  const [out, setOut] = React.useState(text);
  React.useEffect(() => {
    if (reduced || !ref.current || !('IntersectionObserver' in window)) return undefined;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const dur = 260 + text.length * 30;
      const tick = (now) => {
        const k = Math.min(1, (now - t0) / dur);
        const fixed = Math.floor(k * text.length);
        setOut(Array.from(text, (ch, i) => (i < fixed || ch === ' ' ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join(''));
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(ref.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [text, reduced]);
  return (
    <span ref={ref} className={className} aria-label={text}>
      <span aria-hidden="true">{out}</span>
    </span>
  );
}

function Eyebrow({ children, reduced, className = '' }) {
  return (
    <p className={`flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.5em] text-[#f5d35e] ${className}`}>
      <span className="bds-gold-bg inline-block h-px w-8" />
      <Scramble text={children} reduced={reduced} />
    </p>
  );
}

/* ═══════════════════════════════ PAGE ═══════════════════════════════ */

function AboutPage() {
  const reduced = useReducedMotion();
  const refs = React.useMemo(
    () => ({
      bar: React.createRef(),
      hero: React.createRef(),
      heroImg: React.createRef(),
      heroText: React.createRef(),
      barTop: React.createRef(),
      barBot: React.createRef(),
      time: React.createRef(),
      story: React.createRef(),
      line: React.createRef(),
      lineFill: React.createRef(),
      words: { current: [] },
      stops: { current: [] },
    }),
    []
  );
  useScrollEngine(refs, reduced);
  useReveal();

  /* 3D tilt on director cards (one listener) */
  const tiltRef = React.useRef(null);
  const onMove = (e) => {
    if (reduced || e.pointerType !== 'mouse') return;
    const t = e.target.closest?.('[data-tilt]');
    if (tiltRef.current && tiltRef.current !== t) tiltRef.current.style.transform = '';
    tiltRef.current = t;
    if (!t) return;
    const b = t.getBoundingClientRect();
    const px = (e.clientX - b.left) / b.width - 0.5;
    const py = (e.clientY - b.top) / b.height - 0.5;
    t.style.transform = `perspective(900px) rotateX(${(-py * 8).toFixed(2)}deg) rotateY(${(px * 10).toFixed(2)}deg)`;
  };
  const onLeave = () => {
    if (tiltRef.current) tiltRef.current.style.transform = '';
    tiltRef.current = null;
  };

  /* services: one panel open at a time (hover, focus or tap) */
  const [openSvc, setOpenSvc] = React.useState(0);

  let w = 0; // running word index for the scroll-lit story

  return (
    <>
      <Meta title="About | Bharat Designer Show" description="The vision behind Bharat Designer Show: founder Sharad Chaudhary, the directors, and what the show does for Indian fashion." />

      <style>{`
        @keyframes bds-pulse { 0%,100% { opacity: .45; } 50% { opacity: 1; } }
        @keyframes bds-grain { 0% { transform: translate(0,0); } 25% { transform: translate(-3%,2%); } 50% { transform: translate(2%,-3%); } 75% { transform: translate(-2%,-2%); } 100% { transform: translate(0,0); } }
        @keyframes bds-cue { from { transform: translateY(-100%); } to { transform: translateY(200%); } }

        .bds-gold-bg { background-image: linear-gradient(115deg, #6e470b 0%, #9e6b14 22%, #f5d35e 48%, #c99824 72%, #7d520d 100%); }
        .bds-gold-text { background-image: linear-gradient(115deg, #9c6a13 0%, #f7dc72 48%, #c59320 100%); -webkit-background-clip: text; background-clip: text; color: transparent; }
        .bds-gold-border { border-color: rgba(217, 167, 56, 0.45); }

        .bds-rv { opacity: 0; translate: 0 30px; transition: opacity 1s cubic-bezier(.16,1,.3,1), translate 1s cubic-bezier(.16,1,.3,1); }
        .bds-rv.in { opacity: 1; translate: 0 0; }

        /* kinetic type */
        .bds-mask { display: inline-block; overflow: hidden; vertical-align: top; padding-bottom: .1em; margin-bottom: -.1em; }
        .bds-word { display: inline-block; transform: translate3d(0,108%,0) rotate(7deg); transform-origin: 0 100%; transition: transform 1.15s cubic-bezier(.16,1,.3,1); }
        [data-reveal].in .bds-word { transform: none; }
        .bds-chars { display: inline-block; perspective: 700px; }
        .bds-char { display: inline-block; opacity: 0; transform: translate3d(0,.45em,0) rotateX(-88deg); transform-origin: 50% 100%; transition: transform 1s cubic-bezier(.16,1,.3,1), opacity .6s ease; }
        [data-reveal].in .bds-char { opacity: 1; transform: none; }

        /* hero */
        .bds-letterbox { transform-origin: top; will-change: transform; }
        .bds-letterbox.bot { transform-origin: bottom; }
        .bds-grain { background-image: ${GRAIN}; mix-blend-mode: overlay; opacity: .14; animation: bds-grain .5s steps(4) infinite; }
        .bds-cue { animation: bds-cue 1.8s cubic-bezier(.77,0,.18,1) infinite; }

        /* founder: gold curtain lifts off the photo */
        .bds-curtain { position: relative; overflow: hidden; }
        .bds-curtain::after { content: ''; position: absolute; inset: 0; z-index: 3; transform-origin: 50% 0; pointer-events: none;
          background: linear-gradient(160deg, #7d520d, #f5d35e 45%, #9e6b14); transition: transform 1.3s cubic-bezier(.77,0,.18,1) .1s; }
        .bds-curtain.in::after { transform: scaleY(0); }
        .bds-curtain img { transform: scale(1.2); transition: transform 1.9s cubic-bezier(.16,1,.3,1) .2s; }
        .bds-curtain.in img { transform: scale(1); }
        .bds-w { color: rgba(255,255,255,.16); transition: color .35s ease; }
        .bds-w.is-lit { color: rgba(255,255,255,.82); }
        .bds-w.is-lit.gold { color: #f5d35e; }

        /* directors */
        [data-tilt] { transition: transform .5s cubic-bezier(.16,1,.3,1); transform-style: preserve-3d; }
        .bds-credit img { filter: grayscale(1) contrast(1.05); transition: filter .8s ease, transform .9s cubic-bezier(.16,1,.3,1); }
        .bds-credit:hover img, .bds-credit:focus-within img { filter: none; transform: scale(1.06); }
        .bds-credit .bds-frame { transition: inset .6s cubic-bezier(.16,1,.3,1), border-color .6s; }
        .bds-credit:hover .bds-frame { inset: -10px; border-color: #f5d35e; }

        /* services: cinematic accordion */
        .bds-svc { transition: flex-grow .8s cubic-bezier(.77,0,.18,1); }
        .bds-svc img { transition: transform 1.2s cubic-bezier(.16,1,.3,1), opacity .8s, filter .8s; }
        .bds-svc[data-open='false'] img { filter: grayscale(1); opacity: .45; }
        .bds-svc[data-open='true'] img { transform: scale(1.05); }
        .bds-svc .bds-svc-body { transition: opacity .6s ease .25s, translate .8s cubic-bezier(.16,1,.3,1) .2s; }
        .bds-svc[data-open='false'] .bds-svc-body { opacity: 0; translate: 0 20px; }
        .bds-svc .bds-svc-v { transition: opacity .4s; }
        .bds-svc[data-open='true'] .bds-svc-v { opacity: 0; }

        /* journey */
        .bds-stop-dot { transition: background .5s, box-shadow .5s, transform .5s cubic-bezier(.16,1,.3,1); }
        .is-on .bds-stop-dot { background: #f5d35e; box-shadow: 0 0 0 6px rgba(245,211,94,.15), 0 0 24px rgba(245,211,94,.8); transform: scale(1.15); }
        .bds-stop-text { opacity: .35; transition: opacity .6s; }
        .is-on .bds-stop-text { opacity: 1; }

        [data-scroll-item] { transition: transform .22s cubic-bezier(.16,1,.3,1); will-change: transform; }

        @media (prefers-reduced-motion: reduce) {
          .bds-grain, .bds-cue { animation: none !important; }
          .bds-rv { opacity: 1; translate: none; transition: none; }
          .bds-word, .bds-char { transform: none !important; opacity: 1 !important; transition: none !important; }
          .bds-curtain::after { display: none; }
          .bds-curtain img { transform: none !important; }
          [data-scroll-item], [data-tilt], .bds-letterbox { transform: none !important; }
          .bds-svc, .bds-svc img, .bds-svc .bds-svc-body { transition: none !important; }
        }
      `}</style>

      {/* scroll progress */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] bg-white/10">
        <div ref={refs.bar} className="bds-gold-bg h-full origin-left" style={{ transform: 'scaleX(0)' }} />
      </div>

      <main className="bg-black text-white" onPointerMove={onMove} onPointerLeave={onLeave}>
        {/* ═════ 1 · OPENING SHOT: the banner zooms out, letterbox bars close in as you scroll ═════ */}
        <section ref={refs.hero} className="relative flex h-[85vh] min-h-[560px] w-full items-end overflow-hidden pb-24 md:h-[90vh]">
          <div className="absolute inset-0 z-0">
            <img
              ref={refs.heroImg}
              src={aboutBanner}
              alt="Bharat Designer Show"
              className="h-full w-full object-cover opacity-70"
              style={{ transform: reduced ? 'none' : 'scale(1.2)', willChange: 'transform' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/40" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,.7))]" />
            <div className="bds-grain pointer-events-none absolute inset-0" />
          </div>

          {/* letterbox bars with film details */}
          <div ref={refs.barTop} className="bds-letterbox absolute inset-x-0 top-0 z-20 flex h-[8vh] items-end justify-between bg-black px-6 pb-2 text-[10px] uppercase tracking-[0.35em] text-white/55 md:px-12">
            <span>
              Scene 01 — <span className="text-[#f5d35e]">About</span>
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-red-500" style={{ animation: reduced ? 'none' : 'bds-pulse 1.2s infinite' }} />
              Rec
            </span>
          </div>
          <div ref={refs.barBot} className="bds-letterbox bot absolute inset-x-0 bottom-0 z-20 flex h-[6vh] items-start justify-between bg-black px-6 pt-2 text-[10px] uppercase tracking-[0.35em] text-white/55 md:px-12">
            <span ref={refs.time} className="tabular-nums text-[#f5d35e]">00:00:00:00</span>
            <span className="hidden md:inline">Bharat Designer Show · Dreamz Production House</span>
          </div>

          <div ref={refs.heroText} className="container relative z-10 mx-auto px-6 md:px-12">
            <div className="max-w-4xl">
              <h4 className="mb-4 text-[10px] font-bold uppercase tracking-[0.8em] text-[#f5d35e]">
                <Scramble text="The Heritage Project" reduced={reduced} />
              </h4>
              <h1 data-reveal="" className="mb-6 text-6xl font-bold uppercase leading-none tracking-tighter md:text-9xl">
                <Chars text="About" start={100} />
                <br />
                <span className="italic text-transparent" style={{ WebkitTextStroke: '1px #e8be48' }}>
                  <Chars text="Bharat" start={380} />
                </span>
              </h1>
              <p data-reveal="" className="bds-rv max-w-md text-sm font-light leading-7 text-white/70 md:text-base" style={{ transitionDelay: '800ms' }}>
                The people, the vision and the runway behind three seasons of Indian fashion.
              </p>
            </div>
          </div>

          <span className="absolute bottom-[8vh] right-6 z-10 hidden flex-col items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-white/50 md:flex md:right-12">
            Scroll
            <span className="relative block h-10 w-px overflow-hidden bg-white/15">
              <span className="bds-cue absolute inset-x-0 top-0 h-1/2 bg-[#f5d35e]" />
            </span>
          </span>
        </section>

        {/* ═════ 2 · FOUNDER: gold curtain lifts off the photo, the story lights up as you read ═════ */}
        <section className="relative overflow-hidden border-t border-white/10 bg-black px-6 py-20 text-white md:px-12 md:py-28">
          <span aria-hidden="true" className="pointer-events-none absolute -right-10 top-10 select-none text-[22vw] font-bold uppercase leading-none tracking-tighter text-transparent" style={{ WebkitTextStroke: '1px rgba(232,190,72,.08)' }}>
            Vision
          </span>
          <div className="container relative mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-[0.85fr_1.15fr] md:gap-20">
            <div className="order-2 relative mx-auto w-full max-w-md md:order-none" data-scroll-item data-speed="0.07">
              <div className="bds-gold-border absolute -inset-3 border" />
              <div data-reveal="" className="bds-curtain relative">
                <img src={sharadPhoto} alt="Sharad Chaudhary, Founder of Bharat Designer Show" className="relative aspect-[4/5] w-full object-cover" />
                <div className="absolute bottom-0 left-0 right-0 z-[2] bg-gradient-to-t from-black/90 to-transparent px-6 pb-6 pt-20">
                  <p className="bds-gold-text text-[10px] font-bold uppercase tracking-[0.4em]">Founder</p>
                  <h3 className="mt-2 text-2xl font-bold uppercase tracking-tight">Sharad Chaudhary</h3>
                </div>
              </div>
            </div>

            <div className="order-1 md:order-none">
              <Eyebrow reduced={reduced} className="mb-5">Our Story</Eyebrow>
              <h2 data-reveal="" className="text-4xl font-bold uppercase leading-[0.95] tracking-tighter md:text-6xl">
                <Split text="A vision brought" />
                <br />
                <span className="font-light">
                  <Split text="to the runway." gold italic start={3} />
                </span>
              </h2>
              <div className="bds-gold-bg my-7 h-px w-20" />
              <div ref={refs.story} className="space-y-5 text-sm font-light leading-7 md:text-base">
                {STORY.map((para, pi) => (
                  <p key={pi}>
                    {para.split(' ').map((word) => {
                      const i = w++;
                      const gold = /Bharat|Designer|Show|Sharad|Chaudhary|Indian/.test(word);
                      return (
                        <span key={i} ref={(el) => (refs.words.current[i] = el)} className={`bds-w ${gold ? 'gold' : ''}`}>
                          {word}{' '}
                        </span>
                      );
                    })}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═════ 3 · THE DIRECTORS: cast credits. Photos turn from black & white to colour, cards tilt ═════ */}
        <section className="overflow-hidden bg-black py-24 text-white">
          <div className="container mx-auto px-6 md:px-12">
            <div className="mb-16 flex flex-wrap items-end justify-between gap-6 md:mb-24">
              <div>
                <Eyebrow reduced={reduced} className="mb-4">Behind the Lens</Eyebrow>
                <h2 data-reveal="" className="text-4xl font-bold uppercase tracking-tighter md:text-6xl">
                  <Split text="The" />
                  <span className="font-light text-transparent" style={{ WebkitTextStroke: '1px #e8be48' }}>
                    <Split text="Directors" italic start={1} />
                  </span>
                </h2>
              </div>
              <p className="max-w-xs text-sm font-light leading-7 text-white/55">In order of appearance. Hover a portrait to bring it to colour.</p>
            </div>

            <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16 lg:grid-cols-3">
              {directors.map((d, i) => (
                <article
                  key={d.name}
                  data-reveal=""
                  className={`bds-rv bds-credit group ${i === 1 ? 'md:translate-y-12' : ''}`}
                  style={{ transitionDelay: `${i * 150}ms` }}
                >
                  <div data-tilt="" className="relative mb-6">
                    <span className="bds-frame bds-gold-border pointer-events-none absolute -inset-3 z-10 border" aria-hidden="true" />
                    <div className="relative aspect-[3/4] overflow-hidden bg-zinc-900">
                      <img src={d.img} alt={`${d.name}, ${d.role}`} loading="lazy" className="h-full w-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      <span className="absolute left-4 top-4 text-[10px] font-bold uppercase tracking-[0.3em] text-[#f5d35e]">Credit {String(i + 1).padStart(2, '0')}</span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <p className="bds-gold-text text-[10px] font-bold uppercase tracking-widest">{d.role}</p>
                    <h3 className="text-2xl font-bold uppercase tracking-tight">
                      <Scramble text={d.name} reduced={reduced} />
                    </h3>
                    <span className="bds-gold-bg block h-px w-10 transition-all duration-700 group-hover:w-full" />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ═════ 4 · FASHION, IN MOTION: a cinematic accordion. One panel opens at a time ═════ */}
        <section className="bg-[#090909] px-6 py-20 text-white md:px-12 md:py-28">
          <div className="container mx-auto max-w-7xl">
            <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
              <div>
                <Eyebrow reduced={reduced} className="mb-4">The world of Bharat Designer Show</Eyebrow>
                <h2 data-reveal="" className="font-serif text-4xl uppercase leading-tight tracking-tight md:text-6xl">
                  <Split text="Fashion," />
                  <span className="font-light">
                    <Split text="in motion." gold italic start={1} />
                  </span>
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-6 text-white/55">Discover the experiences bringing Indian fashion to life.</p>
            </div>

            <div className="flex flex-col gap-3 lg:h-[560px] lg:flex-row">
              {services.map((sv, i) => {
                const open = openSvc === i;
                return (
                  <button
                    key={sv.number}
                    type="button"
                    data-open={open ? 'true' : 'false'}
                    aria-expanded={open}
                    onPointerEnter={(e) => e.pointerType === 'mouse' && setOpenSvc(i)}
                    onFocus={() => setOpenSvc(i)}
                    onClick={() => setOpenSvc(i)}
                    className="bds-svc bds-gold-border group relative min-h-[90px] overflow-hidden border bg-[#151515] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f5d35e] lg:min-h-0"
                    style={{ flexGrow: open ? 5 : 1, flexBasis: 0, minHeight: open ? 380 : undefined }}
                  >
                    <img src={sv.image} alt={sv.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/10" />

                    {/* closed state: number + vertical title */}
                    <span className="bds-svc-v absolute inset-0 flex items-center justify-between px-5 lg:flex-col lg:justify-between lg:px-0 lg:py-6">
                      <span className="bds-gold-text text-xs tracking-[0.2em]">{sv.number}</span>
                      <span className="font-serif text-lg uppercase tracking-wider text-white/85 lg:[writing-mode:vertical-rl] lg:rotate-180">{sv.title}</span>
                    </span>

                    {/* open state */}
                    <span className="bds-svc-body absolute inset-0 flex flex-col justify-between p-6 md:p-8">
                      <span className="flex items-center justify-between">
                        <span className="bds-gold-text text-xs tracking-[0.2em]">{sv.number}</span>
                        <span className="text-lg text-[#f5d35e]">↗</span>
                      </span>
                      <span>
                        <span className="bds-gold-text mb-2 block text-[9px] uppercase tracking-[0.3em]">{sv.tag}</span>
                        <span className="block font-serif text-2xl uppercase leading-tight md:text-3xl">{sv.title}</span>
                        <span className="bds-gold-bg mt-4 block h-px w-16" />
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ═════ 5 · THE JOURNEY: a gold line draws through every season ═════ */}
        <section className="border-t border-white/10 bg-black px-6 py-20 text-white md:px-12 md:py-28">
          <div className="container mx-auto max-w-7xl">
            <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
              <div>
                <Eyebrow reduced={reduced} className="mb-4">The Journey</Eyebrow>
                <h2 data-reveal="" className="text-4xl font-bold uppercase leading-[0.95] tracking-tighter md:text-6xl">
                  <Split text="Three seasons." />
                  <br />
                  <span className="font-light">
                    <Split text="Next, Mumbai." gold italic start={2} />
                  </span>
                </h2>
              </div>
              <a href={REGISTER_URL} className="bds-gold-bg rounded-full px-7 py-3.5 text-sm font-medium text-black transition hover:brightness-110">
                Designer registration →
              </a>
            </div>

            <div ref={refs.line} className="relative">
              <div className="absolute left-[11px] top-3 h-[calc(100%-24px)] w-px bg-white/15 md:left-0 md:right-0 md:top-[11px] md:h-px md:w-auto" aria-hidden="true">
                <div ref={refs.lineFill} className="bds-gold-bg h-full w-full origin-top md:origin-left" style={{ transform: 'scaleX(0)' }} />
              </div>
              <ol className="relative grid gap-10 md:grid-cols-4 md:gap-6">
                {journey.map((j, i) => (
                  <li key={j.no} ref={(el) => (refs.stops.current[i] = el)} className="flex gap-5 md:block">
                    <span className="bds-stop-dot relative z-10 block h-6 w-6 shrink-0 rounded-full border border-[#d4af37]/60 bg-black" />
                    <div className="bds-stop-text md:mt-6">
                      <p className="bds-gold-text text-[10px] font-bold uppercase tracking-[0.4em]">Season {j.no}</p>
                      <p className="mt-2 text-2xl font-bold uppercase tracking-tight">{j.city}</p>
                      <p className={`mt-1 text-sm font-light ${j.next ? 'text-[#f5d35e]' : 'text-white/55'}`}>{j.when}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default AboutPage;