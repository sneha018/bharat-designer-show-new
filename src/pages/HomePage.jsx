import React from 'react';
import Meta from '../components/Meta.jsx';

import dreamzLogo from '../assets/images/dreamz_logo.jpg';
import season1HeroImg from '../assets/images/hero/230A1957.jpg';
import season2Img from '../assets/images/season2/IMG_5236.JPG';
import season3AboutImg from '../assets/images/bds-aboutus.webp';
import aboutRunwayImg from '../assets/images/hero/230A1927.jpg';

/* ═══════════════════════════════ LINKS ═══════════════════════════════
   Change these in one place. Empty strings are hidden automatically. */
const REGISTER_URL = '/contact'; // designer registration page (change to your registration route if different)
const IG = 'https://www.instagram.com/bharat_designer_show/';
const IG_REELS = 'https://www.instagram.com/bharat_designer_show/reels/';
const DREAMZ_IG = 'https://www.instagram.com/dreamzproductionhouse_/';
const DREAMZ_SITE = ''; // Dreamz Production House main website, add when it is live
const LINKEDIN = ''; // add the LinkedIn page URL
const GOOGLE_BUSINESS = ''; // add the Google Business profile URL

/* ═══════════════════════════════ DATA ═══════════════════════════════ */

const pickedRampPhotos = [
  season1HeroImg,
  season2Img,
  aboutRunwayImg,
  '/hero/_Y7A7024.JPG',
  '/hero/_Y7A7029.JPG',
  '/hero/s3r1.JPG',
  '/hero/s40.JPG',

 
  '/hero/s3r2.JPG',
  '/hero/s3r6.JPG',
  '/hero/s32.JPG',
  '/hero/s33.JPG',
  '/hero/_Y7A7126.jpg',
  '/hero/_Y7A7433.JPG',
  '/hero/_Y7A7483.JPG',
  '/hero/IMG_6336 (1).JPG',
  '/hero/_Y7A7866.JPG',
  '/hero/sb5.JPG',
  '/hero/230A1252.JPG',
  '/hero/230A1923.jpg',
  '/hero/sbb3.JPG',
  '/hero/230A2025.JPG',
  '/hero/s34.JPG',
  '/hero/s35.JPG',
  '/hero/s36.JPG',
  '/hero/s38.JPG',
].map((path) => (typeof path === 'string' && path.startsWith('/') ? encodeURI(path) : path));

const galleryTileSpans = [
  'col-span-2 row-span-2', '', 'row-span-2', '', 'col-span-2', '', 'row-span-2', '', '', 'col-span-2', '', '',
  'row-span-2', '', '', 'col-span-2', '', '', 'row-span-2', '', '', '', '', '',
];

/* Dates and venues confirmed by the client on WhatsApp (9 Dec 2026) */
const seasons = [
  {
    no: '01',
    city: 'Noida Film City',
    when: '10–12 Jan 2025',
    line: 'The first runway. Established and emerging designers, with Dubai Beauty School on makeup.',
    image: season1HeroImg,
  },
  {
    no: '02',
    city: 'Noida Film City',
    when: '3–5 Oct 2025',
    line: 'An all-white theme, and India’s first pre-bidding format: designers chose their own models.',
    image: season2Img,
  },
  {
    no: '03',
    city: 'New Delhi',
    when: '1–4 Oct 2026',
    line: 'No fixed theme, complete creative freedom. Actors and pageant winners walked the ramp across four days.',
    image: season3AboutImg,
  },
  {
    no: '04',
    city: 'New Delhi',
    when: 'April · Coming soon',
    line: 'The show returns to New Delhi. Designer registrations are open now.',
    image: null,
    upcoming: true,
  },
];

const heroImages = [
  '/hero/saa5.JPG',
      '/hero/s43.JPG',

  '/hero/saa4.JPG',
  '/hero/saa8.JPG',
  
  '/hero/sbb3.JPG',
  
  '/hero/s3a.JPG',
  '/hero/season31.JPG',
   '/hero/s40.JPG',
  '/hero/sa2.JPG',
  '/hero/230A1374.jpg',
  
    '/hero/IMG_6336 (1).JPG',
    '/hero/230A1992.JPG',

 
  '/hero/sa3.JPG',
      '/hero/s44.JPG',

  '/hero/s32.JPG',
  '/hero/s33.JPG',
  '/hero/s34.JPG',
  '/hero/s35.JPG',
  '/hero/s37.JPG',
  '/hero/s310.JPG',
        '/hero/s45.JPG',


  

 
].map((path) => encodeURI(path));
const colA = heroImages.filter((_, idx) => idx % 2 === 0);
const colB = heroImages.filter((_, idx) => idx % 2 !== 0);
const heroCols = [0, 1, 2].map((c) => heroImages.filter((_, i) => i % 3 === c));
/* the frames that play in the gallery film: public/film/film1.JPG to film10.JPG */
const filmFrames = Array.from({ length: 10 }, (_, i) => `/film/film${i + 1}.JPG`);
/* the photos on the contact sheet, all from public/hero */
const contactPhotos = [
  '/hero/s50.JPG',
  '/hero/s43.JPG',
  '/hero/8C7A8080.JPG',
  '/hero/r1.JPG',
  '/hero/s41.JPG',
  '/hero/saa5.JPG',
  '/hero/_Y7A7857.JPG',
  '/hero/s39.JPG',
  '/hero/s44.JPG',
  '/hero/230A1992.JPG',
  '/hero/s3a.JPG',
  '/hero/sa2.JPG',
  '/hero/s45.JPG',
  '/hero/_Y7A7582 - Copy.jpg',
  '/hero/season31.JPG',
  '/hero/saa4.JPG',
  '/hero/s37.JPG',
  '/hero/230A1374.jpg',
  '/hero/sa3.JPG',
  '/hero/s310.JPG',
  '/hero/saa8.JPG',
].map((path) => encodeURI(path));

/* Instagram reels. The cover comes from Instagram, so a new reel only needs its id (instagram.com/reel/ID/).
   external: Instagram does not let this reel play on other websites, so a tap opens it on Instagram. */
const moments = [
  { id: 'Dfjjc_BR_Ka' },
  { id: 'DeWClQqxUzZ' },
  { id: 'Ded2hLDxdcl' },
  { id: 'DeTiNdzRX1H', external: true },
  { id: 'DeeymkCSuSg', external: true },
  { id: 'DePKcYkS51I', external: true },
  { id: 'DehNc0wSOLi', external: true },
  { id: 'DeTx-r1xW00' },
  { id: 'Dev1i0fhu_a' },
  { id: 'DebFyhTxCUf' },
  { id: 'DeO2uhKSr-R' },
  { id: 'DeQzKd6xbAv' },
];

/* Testimonials: celebrity guests from the client's WhatsApp list.
   No quotes were supplied, so none are shown. Add a real `quote` and it appears on the card. */
const testimonials = [
  { name: 'Ranvijay Singha', role: 'Actor', quote: '' },
  { name: 'Prince Narula', role: 'Actor', quote: '' },
  { name: 'Karan Kundrra', role: 'Actor', quote: '' },
  { name: 'Celina Jaitly', role: 'Actor', quote: '' },
  { name: 'Manika Vishwakarma', role: 'Miss Universe India 2025', quote: '' },
  { name: 'Keziya', role: 'Miss Universe India 2026', quote: '' },
  { name: 'Zoya Afroz', role: 'Actor', quote: '' },
  { name: 'Neha Dhupia', role: 'Actor', quote: '' },
  { name: 'Rajneesh Duggal', role: 'Actor', quote: '' },
];

const partners = [
  { name: 'Dreamz Production House', role: 'Organiser', logo: dreamzLogo },
];
/* each name opens that outlet's article about the show */
const press = [
  { name: 'Outlook India', url: 'https://www.outlookindia.com/xhub/featured-insights/bharat-designer-show-makes-a-statement-with-a-stunning-display-of-style-and-innovation' },
  { name: 'The Hans India', url: 'https://www.thehansindia.com/featured/women/bharat-designer-show-brings-a-new-wave-of-creativity-to-indias-fashion-landscape-1139384' },
  { name: 'Deccan Chronicle', url: 'https://www.deccanchronicle.com/lifestyle/fashion-beauty/designers-shine-at-bharat-designer-show-a-celebration-of-indian-fashion-1857163' },
  { name: 'Asianet Newsable', url: 'https://newsable.asianetnews.com/lifestyle/designers-dazzle-at-the-bharat-designer-show-with-a-beautiful-display-of-style-articleshow-90d7nxv' },
  { name: 'Fashion Value Chain', url: 'https://fashionvaluechain.com/bharat-designer-show-season-2-wows-with-style-and-innovation/' },
];

const dreamzServices = [
  'Fashion shows',
  'Beauty pageants',
  'Movie production',
  'Web series',
  'Casting',
  'Ad-making',
  'Dubai Beauty School',
];
const DREAMZ_ADDRESS = 'C-79 Basement, Shivalik Colony, Malviya Nagar, New Delhi 110017';

const faqs = [
  {
    q: 'What is Bharat Designer Show?',
    a: 'A fashion show by Dreamz Production House that gives emerging and established Indian designers a real runway. Three seasons have run so far, in Noida Film City and New Delhi.',
  },
  {
    q: 'When and where is Season 4?',
    a: 'Season 4 comes to New Delhi in April. Exact dates will be announced on our Instagram, @bharat_designer_show.',
  },
  {
    q: 'I am a designer. How do I show my collection?',
    a: 'Fill in the designer registration form on this website. The team will contact you with the details for the next season.',
  },
  {
    q: 'What happened in the earlier seasons?',
    a: 'Season 1 ran 10–12 January 2025 at Noida Film City. Season 2 ran 3–5 October 2025 at Noida Film City, with an all-white theme and a pre-bidding format where designers chose their own models. Season 3 ran 1–4 October 2026 in New Delhi with no fixed theme.',
  },
  {
    q: 'Which celebrities have been part of the show?',
    a: `Guests have included ${testimonials
      .slice(0, -1)
      .map((t) => t.name)
      .join(', ')} and ${testimonials[testimonials.length - 1].name}.`,
  },
  {
    q: 'Who organises Bharat Designer Show?',
    a: 'Dreamz Production House, a New Delhi event management and talent company. It also works on beauty pageants, movie and web-series production, casting and ad-making.',
  },
  {
    q: 'Can my brand sponsor or partner with the show?',
    a: 'Yes. Reach out through the contact page and the team will share the partnership options for the next season.',
  },
  {
    q: 'Where can I see photos and videos?',
    a: 'Open the gallery on this website, or follow @bharat_designer_show on Instagram for reels from every season.',
  },
];

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E\")";

const initials = (n) =>
  n
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

function useReducedMotion() {
  const [r, setR] = React.useState(
    () => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  );
  React.useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = (e) => setR(e.matches);
    mq.addEventListener?.('change', on);
    return () => mq.removeEventListener?.('change', on);
  }, []);
  return r;
}

/* [data-reveal] elements fade up out of a soft blur the first time they are seen */
function useReveal() {
  React.useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      els.forEach((e) => e.classList.add('in'));
      return;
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

/* Words rise out of a mask one by one (sizes come from the parent heading) */
function Split({ text, gold = false, start = 0 }) {
  return text.split(' ').map((w, i) => (
    <React.Fragment key={i}>
      <span className="bds-mask">
        <span className={`bds-word ${gold ? 'bds-gold-text' : ''}`} style={{ transitionDelay: `${(start + i) * 65}ms` }}>
          {w}
        </span>
      </span>
      {' '}
    </React.Fragment>
  ));
}

/* Letters flip up into place */
function Chars({ text, start = 0 }) {
  return (
    <span className="bds-chars" aria-label={text}>
      {Array.from(text).map((c, i) => (
        <span key={i} aria-hidden="true" className="bds-char" style={{ transitionDelay: `${start + i * 38}ms` }}>
          {c}
        </span>
      ))}
    </span>
  );
}

/* Numbers count up the first time they are seen ("03" → 00, 01, 02, 03) */
function CountUp({ value, className, reduced }) {
  const ref = React.useRef(null);
  const m = /^(\d+)(.*)$/.exec(value);
  const [shown, setShown] = React.useState(value);
  React.useEffect(() => {
    if (!m || reduced || !('IntersectionObserver' in window) || !ref.current) return undefined;
    const target = parseInt(m[1], 10);
    const pad = m[1].startsWith('0') ? m[1].length : 1; // keep "03" style, but 100% never shows as 097%
    let raf = 0;
    setShown(`${'0'.padStart(pad, '0')}${m[2]}`);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (now) => {
        const k = Math.min(1, (now - t0) / 1400);
        const v = Math.round(target * (1 - Math.pow(1 - k, 3)));
        setShown(`${String(v).padStart(pad, '0')}${m[2]}`);
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(ref.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, reduced]);
  return (
    <p ref={ref} className={className} aria-label={value}>
      {shown}
    </p>
  );
}


/* ═══════════════════════════════ MOTION ENGINE ═══════════════════════════════
   One requestAnimationFrame loop. Reads every position first, then writes only
   transform / opacity / clip-path, so the page never re-renders while scrolling. */
function useScrollEngine(r, reduced) {
  React.useEffect(() => {
    let raf = null;

    const update = () => {
      raf = null;
      const vh = window.innerHeight || 1;
      const vw = window.innerWidth || 1;
      const docH = document.documentElement.scrollHeight - vh;

      /* READ */
      const items = reduced ? [] : Array.from(document.querySelectorAll('[data-scroll-item]'));
      const itemRects = items.map((el) => el.getBoundingClientRect());
      const zoomR = r.zoom.current?.getBoundingClientRect();
      const asmR = r.assemble.current?.getBoundingClientRect();
      const tiles = r.assemble.current ? Array.from(r.assemble.current.querySelectorAll('[data-tile]')) : [];
      const filmR = r.film.current?.getBoundingClientRect();

      /* WRITE */
      if (r.bar.current) r.bar.current.style.transform = `scaleX(${(docH > 0 ? clamp(window.scrollY / docH) : 0).toFixed(4)})`;
      if (r.ring.current && !reduced) r.ring.current.style.rotate = `${(window.scrollY * 0.06).toFixed(2)}deg`;
      if (reduced) return;

      items.forEach((el, i) => {
        const rect = itemRects[i];
        if (rect.bottom < -vh || rect.top > vh * 2) return;
        const speed = parseFloat(el.getAttribute('data-speed') || '0.06');
        const shift = -clamp(rect.top + rect.height / 2 - vh / 2, -vh, vh) * speed;
        el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
      });

      /* 1 ─ Expanding runway: a small framed photo grows to fill the screen,
             the headline splits apart, then the copy rises over the photo */
      if (zoomR) {
        const p = clamp(-zoomR.top / Math.max(1, zoomR.height - vh));
        const g = clamp(p / 0.7); // growth finishes at 70%
        const e = 1 - Math.pow(1 - g, 3);
        const insetY = (1 - e) * 26;
        const insetX = (1 - e) * (vw < 768 ? 14 : 34);
        const round = (1 - e) * 28;
        if (r.zoomFrame.current) r.zoomFrame.current.style.clipPath = `inset(${insetY.toFixed(2)}% ${insetX.toFixed(2)}% round ${round.toFixed(1)}px)`;
        if (r.zoomImg.current) r.zoomImg.current.style.transform = `scale(${(1.35 - 0.35 * e).toFixed(4)})`;
        if (r.zoomL.current) {
          r.zoomL.current.style.transform = `translate3d(${(-e * 60).toFixed(2)}vw,0,0)`;
          r.zoomL.current.style.opacity = (1 - e).toFixed(3);
        }
        if (r.zoomR.current) {
          r.zoomR.current.style.transform = `translate3d(${(e * 60).toFixed(2)}vw,0,0)`;
          r.zoomR.current.style.opacity = (1 - e).toFixed(3);
        }
        const c = clamp((p - 0.62) / 0.25);
        if (r.zoomCopy.current) {
          r.zoomCopy.current.style.opacity = c.toFixed(3);
          r.zoomCopy.current.style.transform = `translate3d(0, ${((1 - c) * 50).toFixed(1)}px, 0)`;
        }
        if (r.zoomShade.current) r.zoomShade.current.style.opacity = (c * 0.75).toFixed(3);
      }

      /* the floating sticker steps aside while the film plays */
      if (r.sticker.current && filmR) {
        const inFilm = filmR.top < vh * 0.5 && filmR.bottom > vh * 0.5;
        r.sticker.current.style.opacity = inFilm ? '0' : '';
        r.sticker.current.style.pointerEvents = inFilm ? 'none' : '';
      }

      /* 3 ─ The film: scroll scrubs through the frames like a playhead */
      if (filmR && r.filmRefs?.current.length) {
        const frames = r.filmRefs.current;
        const N = frames.length;
        const p = clamp(-filmR.top / Math.max(1, filmR.height - vh));
        const head = p * (N - 1 + 0.9); // playhead in frames, with a short hold at the end
        frames.forEach((el, i) => {
          if (!el) return;
          const near = head - i;
          if (near < -1.2 || near > 2.2) {
            el.style.clipPath = i === 0 || near > 0 ? 'inset(0 0 0 0)' : 'inset(100% 0 0 0)';
            return;
          }
          /* shutter wipe from the bottom as the frame cuts in */
          const cut = i === 0 ? 1 : clamp((near + 0.35) / 0.35);
          const ce = 1 - Math.pow(1 - cut, 3);
          el.style.clipPath = `inset(${((1 - ce) * 100).toFixed(2)}% 0 0 0)`;
          /* slow Ken Burns push while the frame is on screen */
          const kb = clamp((near + 0.35) / 1.35);
          const img = el.firstElementChild;
          if (img) img.style.transform = `scale(${(1.18 - kb * 0.14).toFixed(4)}) translate3d(${((i % 2 ? 1 : -1) * kb * 1.6).toFixed(2)}%, ${(kb * -1.2).toFixed(2)}%, 0)`;
        });
        const cur = clamp(Math.floor(head + 0.15), 0, N - 1);
        if (r.filmCount.current) r.filmCount.current.textContent = `${String(cur + 1).padStart(2, '0')} / ${String(N).padStart(2, '0')}`;
        if (r.filmBar.current) r.filmBar.current.style.transform = `scaleX(${p.toFixed(4)})`;
        if (r.filmTime.current) {
          const secs = p * 96; // the "film" runs 1:36
          const ff = Math.floor((secs % 1) * 24);
          r.filmTime.current.textContent = `00:${String(Math.floor(secs / 60)).padStart(2, '0')}:${String(Math.floor(secs % 60)).padStart(2, '0')}:${String(ff).padStart(2, '0')}`;
        }
        r.filmThumbs?.current.forEach((t, i) => t && t.classList.toggle('is-on', i === cur));
        if (r.filmTitle.current) {
          const o = 1 - clamp(head / 0.5);
          r.filmTitle.current.style.opacity = o.toFixed(3);
          r.filmTitle.current.style.transform = `scale(${(1 + (1 - o) * 0.08).toFixed(3)})`;
        }
        if (r.filmEnd.current) {
          const e2 = clamp((head - (N - 1 + 0.35)) / 0.45);
          r.filmEnd.current.style.opacity = e2.toFixed(3);
          r.filmEnd.current.style.pointerEvents = e2 > 0.6 ? 'auto' : 'none';
        }
      }

      /* 2 ─ Gallery assembles: scattered polaroids fly into the grid */
      if (asmR && tiles.length) {
        const q = 1 - Math.pow(1 - clamp((vh * 1.05 - asmR.top) / (vh * 0.95)), 3);
        const wide = vw >= 768;
        tiles.forEach((t, i) => {
          if (!wide) {
            t.style.transform = '';
            return;
          }
          const k = 1 - q;
          const dx = (((i * 73) % 11) - 5) * 46 * k;
          const dy = (((i * 37) % 9) - 2) * 60 * k + 120 * k;
          const rot = (((i * 53) % 13) - 6) * 2.4 * k;
          t.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${(0.82 + 0.18 * q).toFixed(3)})`;
        });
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

/* Text that decodes itself: random glyphs settle into the real letters */
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789✦◆';
function Scramble({ text, className, as: Tag = 'span', reduced }) {
  const ref = React.useRef(null);
  const [out, setOut] = React.useState(text);
  React.useEffect(() => {
    if (reduced || !ref.current) {
      setOut(text);
      return undefined;
    }
    let raf = 0;
    let started = false;
    const run = () => {
      started = true;
      const t0 = performance.now();
      const dur = 260 + text.length * 32;
      const tick = (now) => {
        const k = Math.min(1, (now - t0) / dur);
        const fixed = Math.floor(k * text.length);
        let s = '';
        for (let i = 0; i < text.length; i++) {
          const ch = text[i];
          s += i < fixed || ch === ' ' ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0];
        }
        setOut(s);
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    const io =
      'IntersectionObserver' in window
        ? new IntersectionObserver(([e]) => {
            if (e.isIntersecting && !started) {
              io.disconnect();
              run();
            }
          }, { threshold: 0.4 })
        : null;
    io ? io.observe(ref.current) : run();
    return () => {
      io?.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [text, reduced]);
  return (
    <Tag ref={ref} className={className} aria-label={text}>
      <span aria-hidden="true">{out}</span>
    </Tag>
  );
}

/* Runway trail: moving the mouse leaves a trail of runway photos.
   On touch screens the trail walks itself while the section is on screen. */
function useRunwayTrail(areaRef, photos, reduced) {
  React.useEffect(() => {
    const area = areaRef.current;
    if (!area || reduced) return undefined;
    let n = 0;
    let lx = -999;
    let ly = -999;
    let z = 1;
    const spawn = (x, y, dx) => {
      const img = document.createElement('img');
      img.src = photos[n++ % photos.length];
      img.alt = '';
      img.className = 'bds-trail';
      img.style.left = `${x}px`;
      img.style.top = `${y}px`;
      img.style.zIndex = String(z++);
      img.style.setProperty('--r', `${clamp(dx * 0.4, -14, 14).toFixed(1)}deg`);
      area.appendChild(img);
      setTimeout(() => img.remove(), 1500);
      while (area.querySelectorAll('.bds-trail').length > 14) area.querySelector('.bds-trail')?.remove();
    };
    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      const b = area.getBoundingClientRect();
      const x = e.clientX - b.left;
      const y = e.clientY - b.top;
      const dx = x - lx;
      if (Math.hypot(dx, y - ly) > 85) {
        spawn(x, y, dx);
        lx = x;
        ly = y;
      }
    };
    /* auto-walk for touch devices / no mouse */
    let auto = 0;
    let t = 0;
    const coarse = window.matchMedia('(hover: none)').matches;
    const step = () => {
      const b = area.getBoundingClientRect();
      t += 0.55;
      const x = b.width * (0.5 + 0.38 * Math.sin(t * 0.9));
      const y = b.height * (0.5 + 0.3 * Math.sin(t * 1.7));
      spawn(x, y, Math.cos(t * 0.9) * 40);
    };
    const io =
      coarse && 'IntersectionObserver' in window
        ? new IntersectionObserver(([e]) => {
            clearInterval(auto);
            if (e.isIntersecting) auto = setInterval(step, 260);
          })
        : null;
    io?.observe(area);
    area.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      io?.disconnect();
      clearInterval(auto);
      area.removeEventListener('pointermove', onMove);
      area.querySelectorAll('.bds-trail').forEach((el) => el.remove());
    };
  }, [areaRef, photos, reduced]);
}

/* Circular text (SVG textPath). `fit` spreads the letters so they close the circle */
function RingText({ text, size = 220, className = '', fit = false }) {
  const id = React.useId().replace(/:/g, '');
  const r = size / 2 - 14;
  const around = fit ? { textLength: (2 * Math.PI * r).toFixed(1), lengthAdjust: 'spacing' } : {};
  return (
    <svg viewBox={`0 0 ${size} ${size}`} className={className} aria-hidden="true">
      <defs>
        <path id={id} d={`M ${size / 2},${size / 2} m -${r},0 a ${r},${r} 0 1,1 ${r * 2},0 a ${r},${r} 0 1,1 -${r * 2},0`} />
      </defs>
      <text fill="currentColor" {...around} style={{ fontSize: 11, letterSpacing: '0.32em', textTransform: 'uppercase', fontWeight: 600 }}>
        <textPath href={`#${id}`} {...around}>{text}</textPath>
      </text>
    </svg>
  );
}

function Eyebrow({ children, reduced }) {
  return (
    <p className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.5em] text-[#f5d35e]">
      <span className="bds-gold-bg inline-block h-px w-8" />
      <Scramble text={children} reduced={reduced} />
    </p>
  );
}

/* ═══════════════════════════════ PAGE ═══════════════════════════════ */

function HomePage() {
  const reduced = useReducedMotion();
  const refs = React.useMemo(
    () => ({
      bar: React.createRef(),
      ring: React.createRef(),
      zoom: React.createRef(),
      zoomFrame: React.createRef(),
      zoomImg: React.createRef(),
      zoomL: React.createRef(),
      zoomR: React.createRef(),
      zoomCopy: React.createRef(),
      zoomShade: React.createRef(),
      assemble: React.createRef(),
      film: React.createRef(),
      sticker: React.createRef(),
      filmTitle: React.createRef(),
      filmEnd: React.createRef(),
      filmTime: React.createRef(),
      filmCount: React.createRef(),
      filmBar: React.createRef(),
    }),
    []
  );
  const filmRefs = React.useRef([]);
  const filmThumbs = React.useRef([]);
  refs.filmRefs = filmRefs;
  refs.filmThumbs = filmThumbs;
  useScrollEngine(refs, reduced);
  useReveal();

  const trailRef = React.useRef(null);
  const trailPhotos = React.useMemo(() => pickedRampPhotos.slice(3, 17), []);
  useRunwayTrail(trailRef, trailPhotos, reduced);

  /* Seasons: hovering a row shows that season's photo following the cursor */
  const [hover, setHover] = React.useState(-1);
  const listRef = React.useRef(null);
  const floatRef = React.useRef(null);
  const lastX = React.useRef(0);
  const onListMove = (e) => {
    if (reduced || e.pointerType !== 'mouse' || !floatRef.current || !listRef.current) return;
    const b = listRef.current.getBoundingClientRect();
    const x = e.clientX - b.left;
    const y = e.clientY - b.top;
    const rot = clamp((x - lastX.current) * 0.6, -12, 12);
    lastX.current = x;
    floatRef.current.style.transform = `translate3d(${x.toFixed(0)}px, ${y.toFixed(0)}px, 0) translate(-50%, -50%) rotate(${rot.toFixed(1)}deg)`;
  };

  /* Stars */
  const [ti, setTi] = React.useState(0);
  const n = testimonials.length;
  const starHold = React.useRef(false);
  React.useEffect(() => {
    if (reduced) return undefined;
    const id = setInterval(() => !starHold.current && setTi((v) => (v + 1) % n), 3200);
    return () => clearInterval(id);
  }, [reduced, n]);
  const star = testimonials[ti];

  /* Reels */
  const [active, setActive] = React.useState(0);
  const [playing, setPlaying] = React.useState(null);
  const total = moments.length;
  const hold = React.useRef(false);
  const loadedReels = React.useRef(new Set()); // reels load when they first come near the centre, then stay loaded
  const touchX = React.useRef(0);
  const go = (d) => {
    setPlaying(null);
    setActive((v) => (v + d + total) % total);
  };
  React.useEffect(() => {
    if (reduced || playing) return undefined;
    const id = setInterval(() => !hold.current && setActive((v) => (v + 1) % total), 3200);
    return () => clearInterval(id);
  }, [reduced, playing, total]);

  const [openFaq, setOpenFaq] = React.useState(0);

  /* Hero: spotlight + photo wall leans with the mouse (CSS variables, no re-render) */
  const heroRef = React.useRef(null);
  const onHeroMove = (e) => {
    if (reduced || e.pointerType !== 'mouse' || !heroRef.current) return;
    const b = heroRef.current.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width;
    const y = (e.clientY - b.top) / b.height;
    heroRef.current.style.setProperty('--sx', `${(x * 100).toFixed(1)}%`);
    heroRef.current.style.setProperty('--sy', `${(y * 100).toFixed(1)}%`);
    heroRef.current.style.setProperty('--mx', (x - 0.5).toFixed(3));
    heroRef.current.style.setProperty('--my', (y - 0.5).toFixed(3));
  };
  const onHeroLeave = () => {
    heroRef.current?.style.setProperty('--mx', 0);
    heroRef.current?.style.setProperty('--my', 0);
  };

  /* Gallery lightbox */
  const [lb, setLb] = React.useState(-1);
  const [lbPhotos, setLbPhotos] = React.useState(pickedRampPhotos); // the set being viewed: film frames or contact sheet
  const openPhoto = (photos, i) => {
    setLbPhotos(photos);
    setLb(i);
  };
  const lbTouch = React.useRef(0);
  const lbClose = React.useRef(null);
  const lbReturn = React.useRef(null);
  const photoCount = lbPhotos.length;
  const lbGo = React.useCallback((d) => setLb((v) => (v < 0 ? v : (v + d + photoCount) % photoCount)), [photoCount]);
  React.useEffect(() => {
    if (lb < 0) return undefined;
    if (!lbReturn.current) lbReturn.current = document.activeElement;
    lbClose.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setLb(-1);
      else if (e.key === 'ArrowRight') lbGo(1);
      else if (e.key === 'ArrowLeft') lbGo(-1);
      else if (e.key === 'Tab') {
        /* keep focus inside the lightbox */
        const f = Array.from(document.querySelectorAll('.bds-lightbox button'));
        const i = f.indexOf(document.activeElement);
        e.preventDefault();
        f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length]?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [lb, lbGo]);
  React.useEffect(() => {
    if (lb < 0 && lbReturn.current) {
      lbReturn.current.focus?.();
      lbReturn.current = null;
    }
  }, [lb]);

  const socials = [
    ['Instagram', IG],
    ['Dreamz on Instagram', DREAMZ_IG],
    ['LinkedIn', LINKEDIN],
    ['Google', GOOGLE_BUSINESS],
  ].filter(([, url]) => url);

  return (
    <>
      <Meta
        title="Bharat Designer Show | Season 4 coming to New Delhi"
        description="Bharat Designer Show by Dreamz Production House. Three seasons in Noida Film City and New Delhi. Season 4 comes to New Delhi in April. Designer registrations open."
      />

      <style>{`
        /* "hidden" on html/body/wrappers breaks position: sticky; "clip" crops the same way without breaking it */
        html, body, .page-wrapper { overflow-x: clip !important; }
        .page-transition-wrapper { overflow: clip !important; }

        @keyframes bds-up { from { transform: translateY(0); } to { transform: translateY(-50%); } }
        @keyframes bds-down { from { transform: translateY(-50%); } to { transform: translateY(0); } }
        @keyframes bds-tick { to { transform: translateX(-50%); } }
        @keyframes bds-tickr { from { transform: translateX(-50%); } to { transform: translateX(0); } }
        @keyframes bds-spin { to { transform: rotate(360deg); } }
        @keyframes bds-pulse { 0%,100% { opacity: .45; } 50% { opacity: 1; } }
        @keyframes bds-trail { 0% { opacity: 0; transform: translate(-50%,-50%) scale(.6) rotate(var(--r)); }
          15% { opacity: 1; transform: translate(-50%,-50%) scale(1) rotate(var(--r)); }
          100% { opacity: 0; transform: translate(-50%,-50%) scale(.9) rotate(var(--r)); filter: blur(4px); } }
        @keyframes bds-pop { from { opacity: 0; transform: translateY(14px) scale(.96); } to { opacity: 1; transform: none; } }
        .bds-cols:hover .bds-col, .bds-marquee:hover .bds-track { animation-play-state: paused; }

        .bds-gold-bg { background-image: linear-gradient(115deg, #6e470b 0%, #9e6b14 22%, #f5d35e 48%, #c99824 72%, #7d520d 100%); }
        .bds-gold-text {
          background-image: linear-gradient(115deg, #9c6a13 0%, #f7dc72 48%, #c59320 100%);
          -webkit-background-clip: text; background-clip: text; color: transparent;
        }
        .bds-gold-border { border-color: rgba(217, 167, 56, 0.45); }
        .bds-outline { color: transparent; -webkit-text-stroke: 1px rgba(245,211,94,.55); }

        .bds-rv { opacity: 0; translate: 0 26px; transition: opacity 1s cubic-bezier(.16,1,.3,1), translate 1s cubic-bezier(.16,1,.3,1); }
        .bds-rv.in { opacity: 1; translate: 0 0; }

        /* kinetic type */
        .bds-mask { display: inline-block; overflow: hidden; vertical-align: top; padding-bottom: .1em; margin-bottom: -.1em; }
        .bds-word { display: inline-block; transform: translate3d(0,108%,0) rotate(7deg); transform-origin: 0 100%; transition: transform 1.15s cubic-bezier(.16,1,.3,1); }
        [data-reveal].in .bds-word { transform: none; }
        .bds-chars { display: inline-block; perspective: 700px; }
        .bds-char { display: inline-block; opacity: 0; transform: translate3d(0,.45em,0) rotateX(-88deg); transform-origin: 50% 100%;
          transition: transform 1s cubic-bezier(.16,1,.3,1), opacity .6s ease; }
        [data-reveal].in .bds-char { opacity: 1; transform: none; }
        .bds-showbox { clip-path: inset(0 100% 0 0); transition: clip-path 1.1s cubic-bezier(.77,0,.18,1) .55s; }
        [data-reveal].in .bds-showbox { clip-path: inset(0 0 0 0); }

        /* seasons list */
        .bds-row-line { transform: scaleX(0); transform-origin: left; transition: transform 1.2s cubic-bezier(.77,0,.18,1); }
        .in .bds-row-line, .bds-row-line.in { transform: scaleX(1); }
        .bds-row:hover .bds-row-fill { transform: scaleY(1); }
        .bds-row-fill { transform: scaleY(0); transform-origin: bottom; transition: transform .55s cubic-bezier(.77,0,.18,1); }
        .bds-row:hover .bds-row-city { color: #000; letter-spacing: .02em; }
        .bds-row-city { transition: color .4s, letter-spacing .6s cubic-bezier(.16,1,.3,1); }
        .bds-float { transition: transform .35s cubic-bezier(.16,1,.3,1), opacity .35s ease; will-change: transform; }

        /* hero */
        .bds-hero { --mx: 0; --my: 0; --sx: 70%; --sy: 40%; }
        .bds-spot::before { content: ''; position: absolute; inset: 0; z-index: 1; pointer-events: none;
          background: radial-gradient(520px circle at var(--sx) var(--sy), rgba(245,211,94,.13), transparent 65%); }
        .bds-wall { transform: translate3d(calc(var(--mx) * -26px), calc(var(--my) * -20px), 0) rotate(calc(var(--mx) * -1.2deg));
          transition: transform .8s cubic-bezier(.16,1,.3,1); will-change: transform; }
        .bds-outline-soft { color: transparent; -webkit-text-stroke: 1px rgba(245,211,94,.09); }
        @keyframes bds-cue { from { transform: translateY(-100%); } to { transform: translateY(200%); } }
        .bds-cue { animation: bds-cue 1.8s cubic-bezier(.77,0,.18,1) infinite; }
        @keyframes bds-bob { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
        .bds-float-card { animation: bds-bob 5s ease-in-out infinite; }
        @keyframes bds-sheen-x { from { background-position: 200% 0, 0 0; } to { background-position: -100% 0, 0 0; } }
        .bds-sheen { background-image: linear-gradient(100deg, transparent 30%, rgba(255,255,255,.55) 50%, transparent 70%), linear-gradient(115deg, #6e470b 0%, #9e6b14 22%, #f5d35e 48%, #c99824 72%, #7d520d 100%);
          background-size: 250% 100%, 100% 100%; background-repeat: no-repeat; animation: bds-sheen-x 3.6s ease-in-out infinite; }

        /* testimonials */
        .bds-star-fill { transform: scaleX(0); transform-origin: left; transition: transform .6s cubic-bezier(.77,0,.18,1);
          background-image: linear-gradient(115deg, #6e470b 0%, #9e6b14 22%, #f5d35e 48%, #c99824 72%, #7d520d 100%); }
        .bds-star-fill.is-on { transform: scaleX(1); }
        @keyframes bds-progress { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
        .bds-progress { stroke-dasharray: 1; stroke-dashoffset: 1; animation: bds-progress 3.2s linear forwards; }

        /* gallery + lightbox */
        .bds-tile { box-shadow: 0 20px 40px -22px rgba(0,0,0,.95); }
        @keyframes bds-lb-in { from { opacity: 0; transform: scale(.94); } to { opacity: 1; transform: none; } }
        .bds-lightbox { animation: bds-pop .35s ease both; }
        .bds-lb-img { animation: bds-lb-in .45s cubic-bezier(.16,1,.3,1) both; }

        .bds-sticker { transition: opacity .4s ease; }
        /* the film */
        .bds-frame { will-change: clip-path; }
        .bds-film-grain { background-image: ${GRAIN}; mix-blend-mode: overlay; opacity: .16; animation: bds-grain .5s steps(4) infinite; }
        @keyframes bds-grain { 0% { transform: translate(0,0); } 25% { transform: translate(-3%,2%); } 50% { transform: translate(2%,-3%); } 75% { transform: translate(-2%,-2%); } 100% { transform: translate(0,0); } }
        @keyframes bds-flicker { 0%,100% { opacity: 0; } 47% { opacity: 0; } 48% { opacity: .06; } 49% { opacity: 0; } 82% { opacity: .04; } 83% { opacity: 0; } }
        .bds-flicker { animation: bds-flicker 3.4s linear infinite; }
        .bds-thumb { opacity: .35; filter: grayscale(1); transition: opacity .4s, filter .4s, transform .4s cubic-bezier(.16,1,.3,1); }
        .bds-thumb.is-on { opacity: 1; filter: none; transform: translateY(-4px); box-shadow: 0 0 0 1px #f5d35e, 0 8px 20px -6px rgba(245,211,94,.6); }
        .bds-sprockets { height: 14px; background: repeating-linear-gradient(90deg, transparent 0 10px, rgba(255,255,255,.14) 10px 22px, transparent 22px 32px); }
        .bds-reel { background: #050505; border-block: 1px solid rgba(255,255,255,.08); }
        .bds-reel-track { scrollbar-width: thin; scrollbar-color: #c99824 transparent; }

        /* trusted brands */
        .bds-brand { transition: border-color .5s, transform .6s cubic-bezier(.16,1,.3,1), opacity 1s, translate 1s; }
        .bds-brand:hover { border-color: rgba(245,211,94,.9); transform: translateY(-6px); }
        .bds-brand-shine { background: linear-gradient(110deg, transparent 35%, rgba(245,211,94,.18) 50%, transparent 65%); background-size: 250% 100%;
          background-position: 150% 0; transition: background-position 1.1s ease; }
        .bds-brand:hover .bds-brand-shine { background-position: -50% 0; }
        .bds-press { color: transparent; -webkit-text-stroke: 1px rgba(245,211,94,.5); transition: color .4s, -webkit-text-stroke-color .4s; }
        .bds-press:hover { color: #f5d35e; -webkit-text-stroke-color: #f5d35e; }

        /* runway trail */
        .bds-trail { position: absolute; width: clamp(120px, 14vw, 210px); aspect-ratio: 3/4; object-fit: cover; object-position: top;
          border-radius: 14px; border: 1px solid rgba(245,211,94,.55); box-shadow: 0 30px 60px -20px rgba(0,0,0,.9);
          pointer-events: none; animation: bds-trail 1.5s cubic-bezier(.16,1,.3,1) forwards; }

        /* star ring */
        .bds-ring { animation: bds-spin 40s linear infinite; }
        .bds-pop { animation: bds-pop .6s cubic-bezier(.16,1,.3,1) both; }

        [data-scroll-item], [data-tile] { will-change: transform; }

        @media (prefers-reduced-motion: reduce) {
          .bds-col, .bds-track, .bds-ring, .bds-spin, .bds-pop { animation: none !important; }
          .bds-rv { opacity: 1; translate: none; transition: none; }
          .bds-word, .bds-char { transform: none !important; opacity: 1 !important; transition: none !important; }
          .bds-showbox { clip-path: none !important; }
          .bds-row-line { transform: none; transition: none; }
          [data-scroll-item], [data-tile] { transform: none !important; }
          .bds-wall, .bds-float-card, .bds-cue, .bds-sheen, .bds-lightbox, .bds-lb-img, .bds-progress { animation: none !important; transform: none !important; }
          .bds-star-fill, .bds-brand { transition: none !important; }
          .bds-film-grain, .bds-flicker { animation: none !important; }
        }
      `}</style>

      {/* Scroll progress */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] bg-white/10">
        <div ref={refs.bar} className="bds-gold-bg h-full origin-left" style={{ transform: 'scaleX(0)' }} />
      </div>

      {/* Floating sticker: always one tap from registering for Season 04 */}
      <a
        ref={refs.sticker}
        href={REGISTER_URL}
        aria-label="Season 04 New Delhi, April: designer registration"
        className="bds-sticker group fixed bottom-6 right-6 z-40 hidden h-28 w-28 items-center justify-center md:flex"
      >
        <span ref={refs.ring} className="absolute inset-0 block">
          <RingText text="Season 04 ✦ New Delhi ✦ " size={112} className="bds-ring h-full w-full text-[#f5d35e]" />
        </span>
        <span className="bds-gold-bg flex h-14 w-14 items-center justify-center rounded-full text-xl text-black shadow-[0_10px_40px_-8px_rgba(245,211,94,.8)] transition-transform duration-500 group-hover:rotate-45 group-hover:scale-110">
          ↗
        </span>
      </a>

      <div className="bds-b bg-black font-normal text-white">
        {/* ═════ HERO: same layout, now with a spotlight, a 3-column wall that leans with the mouse,
                 a live Season 04 card and quick stats ═════ */}
      <section
          ref={heroRef}
          onPointerMove={onHeroMove}
          onPointerLeave={onHeroLeave}
          className="bds-hero bds-spot relative grid min-h-[100svh] w-full flex-1 overflow-hidden md:grid-cols-2"
        >
          <span
            aria-hidden="true"
            className="bds-d bds-outline-soft pointer-events-none absolute -left-[2vw] bottom-[-4vw] z-0 select-none text-[34vw] leading-none md:text-[22vw]"
          >
            BDS
          </span>

          <div data-scroll-item data-speed="0.05" className="relative z-10 order-2 flex flex-col justify-center px-5 pb-12 pt-8 md:order-1 md:px-12 md:pt-24 lg:px-16">
            <p className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-[#d4af37]/40 bg-black/50 py-1.5 pl-1.5 pr-4 text-[10px] font-bold uppercase tracking-[0.35em] text-[#f5d35e] backdrop-blur">
              <span className="bds-gold-bg flex h-5 w-5 items-center justify-center rounded-full text-[9px] text-black">✦</span>
              Dreamz production house pvt Ltd
            </p>
            <h1 data-reveal="" className="bds-d text-5xl uppercase leading-[.96] sm:text-6xl md:text-7xl">
              <Chars text="Bharat" start={150} />
              <br />
              <Chars text="Designer" start={380} />
              <br />
              <span className="bds-gold-bg bds-showbox mt-1 inline-block px-3 text-black">
                <Chars text="Show" start={700} />
              </span>
            </h1>
            <p data-reveal="" className="bds-rv mt-6 max-w-sm text-sm font-light leading-7 text-white/60 md:text-base" style={{ transitionDelay: '700ms' }}>
              Three seasons. One runway for emerging and established Indian designers.
            </p>
            <div data-reveal="" className="bds-rv mt-7 flex flex-wrap gap-3" style={{ transitionDelay: '850ms' }}>
              <a
                href={REGISTER_URL}
                className="bds-gold-bg bds-sheen rounded-full px-7 py-3.5 text-sm font-medium text-black shadow-[0_12px_40px_-12px_rgba(245,211,94,.85)] transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5d35e]"
              >
                Register your interest
              </a>
              <a href="#seasons" className="rounded-full border border-[#c99824]/70 px-7 py-3.5 text-sm font-medium text-[#f5d35e] transition hover:bg-[#c99824]/20">
                Explore the seasons
              </a>
            </div>

            {/* quick stats */}
            <dl data-reveal="" className="bds-rv mt-10 grid max-w-md grid-cols-3 divide-x divide-white/10 border-y border-white/10 py-4" style={{ transitionDelay: '1000ms' }}>
              {[
                ['03', 'Seasons'],
                [String(testimonials.length).padStart(2, '0'), 'Star guests'],
                ['04', 'Next: New Delhi'],
              ].map(([num, label]) => (
                <div key={label} className="px-3 first:pl-0">
                  <dt className="text-xs font-light uppercase tracking-wider text-white/55">{label}</dt>
                  <dd>
                    <CountUp value={num} reduced={reduced} className="bds-d bds-gold-text text-2xl md:text-3xl" />
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* photo wall: 3 columns on large screens, leans with the mouse */}
          <div className="bds-cols relative order-1 h-[58svh] overflow-hidden md:order-2 md:h-auto md:max-h-[100dvh]">
            <div className="bds-wall absolute -inset-6 grid grid-cols-2 gap-3 p-3 pt-20 md:pt-3 lg:grid-cols-3">
              {heroCols.map((col, ci) => (
                <div key={ci} className={`overflow-hidden rounded-2xl ${ci === 2 ? 'hidden lg:block' : ''} ${ci === 1 ? 'lg:-mt-16' : ''}`}>
                  <div className="bds-col flex flex-col gap-3" style={{ animation: `${ci % 2 ? 'bds-down' : 'bds-up'} ${80 + ci * 14}s linear infinite` }}>
                    {[...col, ...col].map((src, i) => (
                      <img
                        key={i}
                        src={src}
                        alt={i < col.length ? 'Bharat Designer Show' : ''}
                        aria-hidden={i >= col.length}
                        loading={i < 3 ? 'eager' : 'lazy'}
                        className="aspect-[3/4] w-full rounded-2xl object-cover object-top"
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-28 bg-gradient-to-r from-black to-transparent md:block" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,transparent_40%,rgba(0,0,0,.55))]" />

            {/* live Season 04 card */}
            <a
              href={REGISTER_URL}
              className="bds-float-card absolute bottom-8 left-6 z-10 hidden w-64 rounded-2xl border border-[#d4af37]/50 bg-black/60 p-4 backdrop-blur-md transition hover:border-[#f5d35e] md:block"
            >
              <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.3em] text-[#f5d35e]">
                <span className="h-2 w-2 rounded-full bg-[#f5d35e]" style={{ animation: reduced ? 'none' : 'bds-pulse 1.6s infinite' }} />
                Registrations open
              </span>
              <span className="bds-d mt-2 block text-2xl uppercase leading-tight">Season 04<br />New Delhi</span>
              <span className="mt-1 flex items-center justify-between text-xs font-light text-white/70">
                April · Designer registration
                <span className="text-[#f5d35e]">→</span>
              </span>
            </a>
          </div>

          {/* scroll cue */}
          <a href="#about" aria-label="Scroll to About" className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-white/50 md:flex">
            Scroll
            <span className="relative block h-10 w-px overflow-hidden bg-white/15">
              <span className="bds-cue absolute inset-x-0 top-0 h-1/2 bg-[#f5d35e]" />
            </span>
          </a>
        </section>

        {/* ═════ TICKER ═════ */}
        <div className="bds-gold-border shrink-0 overflow-hidden border-y bg-black py-3 text-[#e8be48]" aria-hidden="true">
          <div className="bds-track flex w-max gap-10 whitespace-nowrap" style={{ animation: 'bds-tick 30s linear infinite' }}>
            {[0, 1, 2, 3, 4, 5].map((k) => (
              <span key={k} className="bds-d text-lg uppercase md:text-xl">
                Noida Film City · Jan 2025 ✦ Noida Film City · Oct 2025 ✦ New Delhi · Oct 2026 ✦ Upcoming Show: New Delhi · April ✦ Dreamz Production House ✦
              </span>
            ))}
          </div>
        </div>

        {/* ═════ 1 · EXPANDING RUNWAY (About) ═════
            Pinned for a while: a framed photo grows to full screen, the headline parts like curtains,
            then the About copy rises over the photo. */}
        <section id="about" ref={refs.zoom} aria-label="About the show" className="relative" style={{ height: reduced ? 'auto' : '260vh' }}>
          <div className={reduced ? 'relative' : 'sticky top-0 h-[100svh] overflow-hidden'}>
            <div
              ref={refs.zoomFrame}
              className={reduced ? 'relative h-[80svh]' : 'absolute inset-0'}
              style={reduced ? undefined : { clipPath: 'inset(26% 34% round 28px)', willChange: 'clip-path' }}
            >
              <img
                ref={refs.zoomImg}
                src="/hero/r2.jpeg"
                alt="Bharat Designer Show Runway"
                className="h-full w-full object-cover object-top"
                style={{ transform: reduced ? 'none' : 'scale(1.35)', willChange: 'transform' }}
              />
              <div ref={refs.zoomShade} className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/10" style={{ opacity: reduced ? 0.75 : 0 }} />
            </div>

            {!reduced && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <span ref={refs.zoomL} className="bds-d absolute right-1/2 mr-[2vw] text-right text-4xl uppercase leading-[.96] sm:text-5xl md:text-6xl">
                  Come for
                  <br />
                  the fashion.
                </span>
                <span ref={refs.zoomR} className="bds-d bds-gold-text absolute left-1/2 ml-[2vw] text-4xl uppercase leading-[.96] sm:text-5xl md:text-6xl">
                  Stay for
                  <br />
                  the feeling.
                </span>
              </div>
            )}

            <div
              ref={refs.zoomCopy}
              className={`${reduced ? 'relative -mt-[45svh]' : 'absolute inset-x-0 bottom-0'} px-5 pb-14 md:px-12 md:pb-20`}
              style={{ opacity: reduced ? 1 : 0 }}
            >
              <div className="mx-auto grid max-w-7xl items-end gap-10 lg:grid-cols-2">
                <div>
                  <p className="bds-gold-text text-[10px] font-bold uppercase tracking-[0.5em]">About the Show</p>
                  <h2 className="bds-d mt-3 text-4xl uppercase leading-[.96] sm:text-5xl md:text-6xl">
                    Come for the fashion.
                    <br />
                    <span className="bds-gold-text">Stay for the feeling.</span>
                  </h2>
                </div>
                <div>
                  <p className="text-sm font-light leading-7 text-white/75 md:text-base">
                    Big ideas, beautiful designs, and the joy of being together. Bharat Designer Show brings art, culture, and fashion onto
                    one stage, giving emerging and established Indian designers a true runway to shine.
                  </p>
                  <div className="mt-6 grid grid-cols-3 gap-4 border-y border-white/15 py-5">
                    {[
                      ['03', 'Seasons'],
                      ['100%', 'Indian Couture'],
                      ['1', 'Grand Stage'],
                    ].map(([num, label]) => (
                      <div key={label}>
                        <CountUp value={num} reduced={reduced} className="bds-d bds-gold-text text-2xl md:text-3xl" />
                        <p className="mt-1 text-xs font-light uppercase tracking-wider text-white/60">{label}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a href="/gallery" className="bds-gold-bg inline-block rounded-full px-8 py-3.5 text-sm font-medium text-black transition hover:brightness-110">
                      See the gallery
                    </a>
                    <a href={REGISTER_URL} className="inline-block rounded-full border border-[#c99824]/70 px-8 py-3.5 text-sm font-medium text-[#f5d35e] transition hover:bg-[#c99824]/20">
                      Register as a designer
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═════ 2 · SEASONS: an editorial index. Hover a city and its photo follows your cursor ═════ */}
        <section id="seasons" className="relative bg-black px-5 py-16 md:px-10 md:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <div>
                <Eyebrow reduced={reduced}>The journey</Eyebrow>
                <h2 data-reveal="" className="bds-d mt-3 text-4xl uppercase leading-[.96] sm:text-5xl md:text-6xl">
                  <Split text="Three seasons." gold />
                  <br />
                  <Split text="One story." start={2} />
                </h2>
              </div>
              <p className="hidden max-w-xs text-sm font-light leading-7 text-white/60 md:block md:text-base">Hover a season to see it. Next stop: New Delhi.</p>
            </div>

            <div
              ref={listRef}
              className="relative"
              onPointerMove={onListMove}
              onPointerLeave={() => setHover(-1)}
            >
              {/* the floating photo (desktop) */}
              <div
                ref={floatRef}
                aria-hidden="true"
                className="bds-float pointer-events-none absolute left-0 top-0 z-20 hidden w-[260px] md:block"
                style={{ opacity: hover >= 0 ? 1 : 0 }}
              >
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-[#f5d35e]/60 shadow-[0_40px_80px_-20px_rgba(0,0,0,.9)]">
                  {seasons.map((x, i) =>
                    x.image ? (
                      <img
                        key={x.no}
                        src={x.image}
                        alt=""
                        className="absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-300"
                        style={{ opacity: hover === i ? 1 : 0 }}
                      />
                    ) : (
                      <div
                        key={x.no}
                        className="absolute inset-0 flex flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_40%,rgba(245,211,94,.35),#0b0a08_70%)] transition-opacity duration-300"
                        style={{ opacity: hover === i ? 1 : 0 }}
                      >
                        <span className="bds-d bds-gold-text text-2xl uppercase md:text-4xl">New Delhi</span>
                        <span className="mt-2 text-xs uppercase tracking-[0.3em] text-white/70">Coming soon</span>
                      </div>
                    )
                  )}
                </div>
              </div>

              {seasons.map((x, i) => (
                <a
                  key={x.no}
                  href={x.upcoming ? REGISTER_URL : '/gallery'}
                  data-reveal=""
                  onPointerEnter={() => setHover(i)}
                  onFocus={() => setHover(i)}
                  onBlur={() => setHover(-1)}
                  className="bds-row group relative block py-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f5d35e] md:py-8"
                >
                  <span className="bds-row-line bds-gold-bg absolute inset-x-0 top-0 h-px" style={{ transitionDelay: `${i * 120}ms` }} />
                  <span className="bds-row-fill bds-gold-bg absolute inset-0" />
                  <span className="relative grid grid-cols-[auto_1fr] items-baseline gap-x-5 gap-y-2 px-2 md:grid-cols-[80px_1fr_auto_auto] md:gap-8 md:px-4">
                    <span className="bds-d text-2xl text-[#f5d35e] transition-colors group-hover:text-black md:text-4xl">
                      {x.no}
                    </span>
                    <span className="bds-row-city bds-d text-2xl uppercase md:text-4xl">
                      {x.city}
                      {x.upcoming && (
                        <span className="ml-3 inline-block translate-y-[-0.3em] rounded-full border border-current px-2 py-0.5 align-middle text-[10px] tracking-widest" style={{ animation: reduced ? 'none' : 'bds-pulse 1.6s infinite' }}>
                          NEXT
                        </span>
                      )}
                    </span>
                    <span className="col-span-2 text-sm font-light text-white/60 transition-colors group-hover:text-black/80 md:col-span-1 md:max-w-xs">
                      {x.line}
                    </span>
                    <span className="col-span-2 text-sm font-medium text-[#f5d35e] transition-colors group-hover:text-black md:col-span-1 md:text-right">
                      {x.when}
                    </span>
                  </span>
                  {/* mobile: show the photo inline */}
                  {x.image ? (
                    <img src={x.image} alt={`Season ${x.no}, ${x.city}`} loading="lazy" className="relative mt-4 aspect-[16/10] w-full rounded-2xl object-cover object-top md:hidden" />
                  ) : null}
                </a>
              ))}
              <span className="bds-gold-bg block h-px w-full" />
            </div>
          </div>
        </section>

        {/* ═════ 3 · RUNWAY TRAIL: move your mouse to walk the runway ═════ */}
        <section
          ref={trailRef}
          aria-label="Walk the runway"
          className="relative flex h-[80svh] cursor-crosshair items-center justify-center overflow-hidden border-y border-white/10 bg-[#0b0b0b]"
        >
          <span aria-hidden="true" className="bds-d bds-outline pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none whitespace-nowrap text-center text-7xl uppercase leading-none md:text-[10rem]">
            Walk the runway
          </span>
          {reduced &&
            trailPhotos.slice(0, 5).map((src, i) => (
              <img
                key={src}
                src={src}
                alt=""
                className="absolute w-36 rounded-xl border border-[#f5d35e]/50 object-cover md:w-48"
                style={{ aspectRatio: '3/4', left: `${12 + i * 17}%`, top: `${20 + (i % 2) * 22}%`, transform: `rotate(${(i - 2) * 5}deg)` }}
              />
            ))}
          <div className="pointer-events-none relative z-[100] text-center">
            <p className="bds-gold-text text-[10px] font-bold uppercase tracking-[0.5em]">Interactive</p>
            <p className="mt-3 text-sm font-light text-white/70 md:text-base">
              <span className="hidden md:inline">Move your cursor here to walk through every season.</span>
              <span className="md:hidden">Every season, every look.</span>
            </p>
          </div>
        </section>

        {/* ═════ 4 · MOMENTS (reels) ═════ */}
        <section className="relative overflow-hidden bg-black py-16 md:py-24" aria-label="The moments">
          <span
            aria-hidden="true"
            data-scroll-item
            data-speed="-0.12"
            className="bds-d pointer-events-none absolute inset-x-0 top-56 z-0 select-none text-center text-7xl leading-none md:top-64 md:text-[10rem]"
            style={{ color: 'transparent', WebkitTextStroke: '1px rgba(217,167,56,.24)' }}
          >
            REELS
          </span>
          <div className="relative z-10 mx-auto max-w-[1400px]">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-5 px-5 md:px-10">
              <div>
                <Eyebrow reduced={reduced}>On Instagram</Eyebrow>
                <h2 data-reveal="" className="bds-d mt-3 text-4xl uppercase leading-[.96] sm:text-5xl md:text-6xl">
                  <Split text="The" />
                  <Split text="moments" gold start={1} />
                </h2>
                <p className="mt-3 max-w-md text-sm font-light leading-7 text-white/60 md:text-base">
                  Tap the centre reel to play it here. More on Instagram at @bharat_designer_show.
                </p>
              </div>
              <a href={IG_REELS} target="_blank" rel="noopener noreferrer" className="bds-gold-bg rounded-full px-6 py-3 text-sm font-medium text-black transition hover:brightness-110">
                Follow on Instagram
              </a>
            </div>

            <div
              className="relative mx-auto h-[420px] max-w-5xl sm:h-[460px] md:h-[500px]"
              style={{ perspective: '1200px' }}
              onPointerEnter={() => (hold.current = true)}
              onPointerLeave={() => (hold.current = false)}
              onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
              onTouchEnd={(e) => {
                const dx = e.changedTouches[0].clientX - touchX.current;
                if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
              }}
            >
              {moments.map((m, i) => {
                let d = i - active;
                if (d > total / 2) d -= total;
                if (d < -total / 2) d += total;
                const ad = Math.abs(d);
                const centre = d === 0;
                const x = Math.sign(d) * [0, 97, 186][Math.min(ad, 2)]; // side cards stand clear of the centre one
                const isPlaying = centre && playing === m.id;
                if (ad <= 2) loadedReels.current.add(m.id);
                return (
                  <div
                    key={m.id}
                    aria-hidden={!centre}
                    style={{
                      transform: `translateX(calc(-50% + ${x}%)) scale(${1 - ad * 0.13}) rotateY(${-d * 8}deg)`,
                      zIndex: 10 - ad,
                      opacity: ad <= 2 ? 1 : 0,
                      pointerEvents: ad <= 2 ? 'auto' : 'none',
                    }}
                    className={`absolute left-1/2 top-0 aspect-[9/16] w-[56vw] overflow-hidden rounded-3xl border-2 bg-neutral-900 transition-all duration-700 ease-out sm:w-[250px] md:w-[270px] ${
                      centre ? 'border-[#e8be48] shadow-[0_0_60px_rgba(217,167,56,.32)]' : 'border-white/25'
                    }`}
                  >
                    {/* the Instagram player is cropped so only the 9:16 video fills the card */}
                    {loadedReels.current.has(m.id) && (
                      <iframe
                        src={`https://www.instagram.com/reel/${m.id}/embed/`}
                        title={`Bharat Designer Show reel ${i + 1}`}
                        loading="lazy"
                        scrolling="no"
                        allow="autoplay; encrypted-media; fullscreen"
                        allowFullScreen
                        tabIndex={isPlaying ? undefined : -1}
                        className="absolute left-1/2 max-w-none -translate-x-1/2 border-0 bg-black"
                        style={{
                          top: -54,
                          width: '144%',
                          height: 'calc(100% + 254px)',
                          pointerEvents: isPlaying ? 'auto' : 'none',
                          filter: m.external ? 'brightness(1.9)' : undefined, // Instagram darkens these covers
                        }}
                      />
                    )}
                    {!isPlaying && (
                      <button
                        type="button"
                        onClick={() => {
                          if (!centre) setActive(i);
                          else if (m.external) window.open(`https://www.instagram.com/reel/${m.id}/`, '_blank', 'noopener,noreferrer');
                          else setPlaying(m.id);
                        }}
                        tabIndex={centre ? undefined : -1}
                        aria-label={centre ? `${m.external ? 'Watch' : 'Play'} reel ${i + 1}${m.external ? ' on Instagram' : ''}` : `Show reel ${i + 1}`}
                        className="group absolute inset-0 block h-full w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f5d35e]"
                      >
                        {/* external reels already show Instagram's own play mark and "Watch on Instagram" */}
                        {centre && !m.external && (
                          <>
                            <span className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/60 to-transparent" />
                            <span className="bds-gold-bg absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition group-hover:scale-110">
                              <span className="ml-1 h-0 w-0 border-y-[10px] border-l-[16px] border-y-transparent border-l-black" />
                            </span>
                            <span className="absolute bottom-4 left-4 text-sm font-normal">Tap to play</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="relative mt-8 flex items-center justify-center gap-5">
              <button type="button" onClick={() => go(-1)} aria-label="Previous reel" className="bds-gold-border flex h-11 w-11 items-center justify-center rounded-full border text-lg text-[#f5d35e] transition hover:bg-[#c99824]/20">
                ←
              </button>
              <span className="bds-d bds-gold-text w-24 text-center text-xl">
                {String(active + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
              <button type="button" onClick={() => go(1)} aria-label="Next reel" className="bds-gold-border flex h-11 w-11 items-center justify-center rounded-full border text-lg text-[#f5d35e] transition hover:bg-[#c99824]/20">
                →
              </button>
            </div>
            <p className="relative mt-4 text-center">
              <a href={`https://www.instagram.com/reel/${moments[active].id}/`} target="_blank" rel="noopener noreferrer" className="bds-gold-text text-xs font-normal underline underline-offset-4">
                Open this reel on Instagram ↗
              </a>
            </p>
          </div>
        </section>

        {/* ═════ 5 · TESTIMONIALS: a name index on the left, a spotlight stage on the right ═════ */}
        <section className="bds-gold-border relative overflow-hidden border-t bg-[#0b0b0b] px-5 py-16 md:px-10 md:py-24" aria-label="Testimonials">
          <span className="pointer-events-none absolute -right-40 top-10 h-[34rem] w-[34rem] rounded-full bg-[#c99824]/10 blur-[110px]" aria-hidden="true" />
          <div className="relative mx-auto max-w-7xl">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <div>
                <Eyebrow reduced={reduced}>Testimonials</Eyebrow>
                <h2 data-reveal="" className="bds-d mt-3 text-4xl uppercase leading-[.96] sm:text-5xl md:text-6xl">
                  <Split text="Voices of the" />
                  <Split text="evening" gold start={3} />
                </h2>
              </div>
              <p className="max-w-xs text-sm font-light leading-7 text-white/60 md:text-base">
                Actors and pageant winners who have been part of Bharat Designer Show.
              </p>
            </div>

            <div
              className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr]"
              onPointerEnter={() => (starHold.current = true)}
              onPointerLeave={() => (starHold.current = false)}
            >
              {/* index of names */}
              <ol className="border-t border-white/10" aria-label="Celebrity guests">
                {testimonials.map((t, i) => {
                  const on = ti === i;
                  return (
                    <li key={t.name} className="border-b border-white/10">
                      <button
                        type="button"
                        onClick={() => setTi(i)}
                        onPointerEnter={() => !reduced && setTi(i)}
                        aria-pressed={on}
                        className="group relative flex w-full items-center gap-4 overflow-hidden py-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f5d35e] md:py-3.5"
                      >
                        <span className={`bds-star-fill absolute inset-0 ${on ? 'is-on' : ''}`} aria-hidden="true" />
                        <span className={`relative w-8 pl-2 text-xs transition-colors ${on ? 'text-black' : 'text-[#f5d35e]/70'}`}>{String(i + 1).padStart(2, '0')}</span>
                        <span className={`bds-d relative flex-1 text-lg uppercase transition-all duration-500 md:text-2xl ${on ? 'translate-x-2 text-black' : 'text-white/80 group-hover:text-white'}`}>
                          {t.name}
                        </span>
                        <span className={`relative pr-3 text-right text-xs font-light transition-colors ${on ? 'text-black/75' : 'text-white/45'}`}>{t.role}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>

              {/* spotlight stage */}
              <div className="relative mx-auto aspect-square w-full max-w-[520px]" aria-live="polite">
                <RingText text={`${testimonials.map((t) => t.name).join(' ✦ ')} ✦ `} size={520} className="bds-ring absolute inset-0 h-full w-full text-[#f5d35e]/60" />
                <span className="absolute inset-[11%] rounded-full border border-dashed border-[#d4af37]/25" aria-hidden="true" />
                {/* autoplay progress ring */}
                {!reduced && (
                  <svg viewBox="0 0 100 100" className="absolute inset-[15%] h-[70%] w-[70%] -rotate-90" aria-hidden="true">
                    <circle cx="50" cy="50" r="48" fill="none" stroke="rgba(245,211,94,.12)" strokeWidth=".6" />
                    <circle key={ti} cx="50" cy="50" r="48" fill="none" stroke="#f5d35e" strokeWidth=".8" pathLength="1" className="bds-progress" />
                  </svg>
                )}
                <div className="absolute inset-[18%] flex flex-col items-center justify-center rounded-full bg-[radial-gradient(circle_at_50%_30%,rgba(245,211,94,.25),#0b0a08_72%)] p-6 text-center shadow-[0_0_100px_-20px_rgba(245,211,94,.5)]">
                  <span key={`m-${ti}`} className="bds-pop bds-d bds-gold-text text-6xl leading-none md:text-7xl">
                    {initials(star.name)}
                  </span>
                  <Scramble key={`n-${ti}`} text={star.name} reduced={reduced} className="bds-d mt-4 block text-lg uppercase md:text-2xl" />
                  <span key={`r-${ti}`} className="bds-pop mt-2 rounded-full border border-[#f5d35e]/40 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.25em] text-[#f5d35e]">
                    {star.role}
                  </span>
                  {star.quote ? (
                    <blockquote key={`q-${ti}`} className="bds-pop mt-4 text-sm font-light leading-6 text-white/80">“{star.quote}”</blockquote>
                  ) : (
                    <span className="mt-4 text-xs font-light text-white/50">Celebrity guest · Bharat Designer Show</span>
                  )}
                  <div className="mt-5 flex items-center gap-3">
                    <button type="button" onClick={() => setTi((ti - 1 + n) % n)} aria-label="Previous star" className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d4af37]/50 text-[#f5d35e] transition hover:bg-[#c99824]/20">←</button>
                    <span className="bds-d text-xs text-white/60">{String(ti + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</span>
                    <button type="button" onClick={() => setTi((ti + 1) % n)} aria-label="Next star" className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d4af37]/50 text-[#f5d35e] transition hover:bg-[#c99824]/20">→</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═════ 6 · GALLERY: "THE FILM"
            The section pins and plays the runway like a fashion film as you scroll:
            letterbox bars, running timecode, shutter-wipe cuts, slow Ken Burns zoom and a film strip.
            Below it, a contact-sheet reel with every photo. Any frame opens full screen. ═════ */}
        <section
          ref={refs.film}
          aria-label="Gallery"
          className="relative bg-black"
          style={{ height: reduced ? 'auto' : `${filmFrames.length * 70 + 100}vh` }}
        >
          <div className={reduced ? 'relative' : 'sticky top-0 h-[100svh] overflow-hidden'}>
            {/* frames */}
            <div className={reduced ? 'grid grid-cols-2 gap-2 p-3 pt-24 md:grid-cols-5' : 'absolute inset-0'}>
              {filmFrames.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => openPhoto(filmFrames, i)}
                  aria-label={`Open frame ${i + 1} full screen`}
                  ref={(el) => (filmRefs.current[i] = el)}
                  className={reduced ? 'relative aspect-[3/4] overflow-hidden rounded-lg' : 'bds-frame absolute inset-0 block h-full w-full cursor-zoom-in overflow-hidden'}
                  style={reduced ? undefined : { zIndex: i + 1, clipPath: i === 0 ? 'inset(0 0 0 0)' : 'inset(100% 0 0 0)' }}
                >
                  <img
                    src={src}
                    alt={`Bharat Designer Show, frame ${i + 1}`}
                    loading={i < 2 ? 'eager' : 'lazy'}
                    className="h-full w-full object-cover object-top"
                    style={reduced ? undefined : { transform: 'scale(1.18)', willChange: 'transform' }}
                  />
                </button>
              ))}
            </div>

            {!reduced && (
              <>
                {/* cinema treatment: vignette, grain, flicker */}
                <div className="pointer-events-none absolute inset-0 z-[40] bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,.75))]" />
                <div className="bds-film-grain pointer-events-none absolute inset-0 z-[41]" />
                <div className="bds-flicker pointer-events-none absolute inset-0 z-[42] bg-black" />

                {/* opening title card */}
                <div ref={refs.filmTitle} className="pointer-events-none absolute inset-0 z-[45] flex flex-col items-center justify-center bg-black/55 px-5 text-center">
                  <p className="text-[10px] font-bold uppercase tracking-[0.6em] text-[#f5d35e]">Dreamz Production House presents</p>
                  <h2 className="bds-d mt-4 text-4xl uppercase leading-[.96] sm:text-5xl md:text-6xl">
                    Every season,
                    <br />
                    <span className="bds-gold-text">every look.</span>
                  </h2>
                  <p className="mt-5 text-xs uppercase tracking-[0.4em] text-white/60">A film in {filmFrames.length} frames · scroll to play</p>
                </div>

                {/* closing card */}
                <div ref={refs.filmEnd} className="absolute inset-0 z-[46] flex flex-col items-center justify-center bg-black/70 px-5 text-center opacity-0" style={{ pointerEvents: 'none' }}>
                  <p className="text-[10px] font-bold uppercase tracking-[0.6em] text-[#f5d35e]">Fin · to be continued in New Delhi</p>
                  <h2 className="bds-d mt-4 text-4xl uppercase leading-[.96] sm:text-5xl md:text-6xl">
                    See the <span className="bds-gold-text">full gallery</span>
                  </h2>
                  <div className="mt-7 flex flex-wrap justify-center gap-3">
                    <a href="/gallery" className="bds-gold-bg rounded-full px-7 py-3.5 text-sm font-medium text-black transition hover:brightness-110">
                      View full gallery →
                    </a>
                    <a href={REGISTER_URL} className="rounded-full border border-[#c99824]/70 px-7 py-3.5 text-sm font-medium text-[#f5d35e] transition hover:bg-[#c99824]/20">
                      Be in Season 04
                    </a>
                  </div>
                </div>

                {/* letterbox: top bar */}
                <div className="absolute inset-x-0 top-0 z-[50] flex h-[11vh] min-h-[56px] items-end justify-between bg-black px-5 pb-3 text-[10px] font-medium uppercase tracking-[0.35em] text-white/60 md:px-10">
                  <span>Bharat Designer Show — <span className="text-[#f5d35e]">The Film</span></span>
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-red-500" style={{ animation: 'bds-pulse 1.2s infinite' }} />
                    Rec
                  </span>
                </div>

                {/* letterbox: bottom bar with timecode, counter and film strip */}
                <div className="absolute inset-x-0 bottom-0 z-[50] bg-black px-5 pb-4 pt-3 md:px-10">
                  <div className="flex items-center justify-between gap-4 text-[10px] font-medium uppercase tracking-[0.3em] text-white/60">
                    <span ref={refs.filmTime} className="bds-d tabular-nums text-[#f5d35e]">00:00:00:00</span>
                    <span className="hidden md:inline">Scroll to play · click a frame to open</span>
                    <span ref={refs.filmCount} className="bds-d tabular-nums">01 / {String(filmFrames.length).padStart(2, '0')}</span>
                  </div>
                  <div className="relative mt-3 h-px bg-white/15">
                    <div ref={refs.filmBar} className="bds-gold-bg absolute inset-0 origin-left" style={{ transform: 'scaleX(0)' }} />
                  </div>
                  <div className="mt-3 flex gap-1.5 overflow-hidden">
                    {filmFrames.map((src, i) => (
                      <span
                        key={src}
                        ref={(el) => (filmThumbs.current[i] = el)}
                        className="bds-thumb relative block h-8 flex-1 overflow-hidden rounded-sm md:h-10"
                        aria-hidden="true"
                      >
                        <img src={src} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
                      </span>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </section>

        {/* contact sheet: every photo on a draggable film reel */}
        <section className="bds-gold-border border-t bg-[#0b0b0b] py-14 md:py-20" aria-label="Contact sheet">
          <div className="mx-auto mb-8 flex max-w-7xl flex-wrap items-end justify-between gap-6 px-5 md:px-10">
            <div>
              <Eyebrow reduced={reduced}>Contact sheet</Eyebrow>
              <p className="mt-3 max-w-md text-sm font-light leading-7 text-white/60 md:text-base">
                Every frame from the runway. Swipe or scroll sideways, tap a frame to open it.
              </p>
            </div>
            <a href="/gallery" className="bds-gold-bg bds-sheen group inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-sm font-medium text-black transition hover:brightness-110">
              View full gallery
              <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
            </a>
          </div>
          <div className="bds-reel relative">
            <div className="bds-sprockets" aria-hidden="true" />
            <ul className="bds-reel-track flex snap-x gap-3 overflow-x-auto px-5 py-5 md:px-10" aria-label="All photos">
              {contactPhotos.map((src, i) => (
                <li key={`${src}-${i}`} className="snap-start">
                  <button
                    type="button"
                    onClick={() => openPhoto(contactPhotos, i)}
                    aria-label={`Open photo ${i + 1} of ${contactPhotos.length}`}
                    className="group relative block h-56 w-40 shrink-0 overflow-hidden rounded-md bg-zinc-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f5d35e] md:h-72 md:w-52"
                  >
                    <img src={src} alt="" loading="lazy" className="h-full w-full object-cover object-top grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0" />
                    <span className="bds-d absolute left-2 top-2 text-[10px] tracking-[0.2em] text-[#f5d35e]">{String(i + 1).padStart(2, '0')}A</span>
                    <span className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10 transition group-hover:ring-2 group-hover:ring-[#f5d35e]" />
                  </button>
                </li>
              ))}
            </ul>
            <div className="bds-sprockets" aria-hidden="true" />
          </div>
        </section>

        {/* Lightbox */}
        {lb >= 0 && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Photo ${lb + 1} of ${photoCount}`}
            className="bds-lightbox fixed inset-0 z-[80] flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm md:p-10"
            onClick={(e) => e.target === e.currentTarget && setLb(-1)}
            onTouchStart={(e) => (lbTouch.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              const dx = e.changedTouches[0].clientX - lbTouch.current;
              if (Math.abs(dx) > 50) lbGo(dx < 0 ? 1 : -1);
            }}
          >
            <img key={lb} src={lbPhotos[lb]} alt={`Bharat Designer Show, photo ${lb + 1}`} className="bds-lb-img max-h-full max-w-full rounded-2xl border border-[#d4af37]/40 object-contain shadow-[0_40px_120px_-20px_rgba(212,175,55,.35)]" />
            <button ref={lbClose} type="button" onClick={() => setLb(-1)} aria-label="Close" className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-[#d4af37]/60 text-xl text-[#f5d35e] transition hover:bg-[#c99824]/20 md:right-8 md:top-8">
              ×
            </button>
            <button type="button" onClick={() => lbGo(-1)} aria-label="Previous photo" className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[#d4af37]/60 bg-black/50 text-lg text-[#f5d35e] transition hover:bg-[#c99824]/20 md:left-8">
              ←
            </button>
            <button type="button" onClick={() => lbGo(1)} aria-label="Next photo" className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[#d4af37]/60 bg-black/50 text-lg text-[#f5d35e] transition hover:bg-[#c99824]/20 md:right-8">
              →
            </button>
            <span className="bds-d absolute bottom-5 left-1/2 -translate-x-1/2 text-sm text-white/70">
              <span className="bds-gold-text">{String(lb + 1).padStart(2, '0')}</span> / {String(photoCount).padStart(2, '0')}
            </span>
          </div>
        )}

        {/* ═════ 7 · Q&A ═════ */}
        <section id="faq" className="bds-gold-border border-t bg-[#0b0b0b] px-5 py-16 md:px-10 md:py-24" aria-label="Questions and answers">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.8fr_1.2fr]">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <Eyebrow reduced={reduced}>Q &amp; A</Eyebrow>
              <h2 data-reveal="" className="bds-d mt-3 text-4xl uppercase leading-[.96] sm:text-5xl md:text-6xl">
                <Split text="Good to" />
                <Split text="know" gold start={2} />
              </h2>
              <p className="mt-4 max-w-sm text-sm font-light leading-7 text-white/60 md:text-base">Everything designers, models, guests and brands usually ask us.</p>
              <a href="/contact" className="mt-7 inline-block rounded-full border border-[#c99824]/70 px-7 py-3.5 text-sm font-medium text-[#f5d35e] transition hover:bg-[#c99824]/20">
                Ask us something else →
              </a>
            </div>
            <div className="border-t border-white/15">
              {faqs.map((f, i) => {
                const open = openFaq === i;
                return (
                  <div key={f.q} className="border-b border-white/15">
                    <h3>
                      <button
                        type="button"
                        id={`faq-q-${i}`}
                        aria-expanded={open}
                        aria-controls={`faq-a-${i}`}
                        onClick={() => setOpenFaq(open ? -1 : i)}
                        className="group flex w-full items-center gap-4 py-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5d35e]"
                      >
                        <span className="bds-d bds-gold-text text-sm">{String(i + 1).padStart(2, '0')}</span>
                        <span className={`flex-1 text-sm font-medium transition-colors md:text-base ${open ? 'text-[#f5d35e]' : 'group-hover:text-[#f5d35e]'}`}>{f.q}</span>
                        <span aria-hidden="true" className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#d4af37]/50 text-[#f5d35e] transition-transform duration-500 ${open ? 'rotate-45 bg-[#c99824]/20' : ''}`}>
                          +
                        </span>
                      </button>
                    </h3>
                    <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className={`grid transition-[grid-template-rows] duration-500 ease-out ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                      <div className="overflow-hidden">
                        <p className="pb-6 pl-9 text-sm font-light leading-7 text-white/65 md:text-base">{f.a}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ═════ 8 · ORGANISER ═════ */}
       <section className="bds-gold-border relative overflow-hidden border-t bg-black px-5 py-16 md:px-10 md:py-24" aria-label="Organised by Dreamz production house pvt Ltd">
          <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[auto_1fr]">
            <div className="relative mx-auto h-64 w-64 md:h-80 md:w-80">
              <RingText text="Dreamz production house pvt Ltd ✦ New Delhi ✦ " size={224} fit className="bds-ring absolute inset-0 h-full w-full text-[#f5d35e]" />
              <img src={dreamzLogo} alt="Dreamz production house pvt Ltd logo" className="absolute inset-[15%] h-[70%] w-[70%] rounded-full border border-[#d4af37]/60 bg-black object-contain p-[9%]" />
            </div>
            <div>
              <Eyebrow reduced={reduced}>Organised by</Eyebrow>
              <h2 data-reveal="" className="bds-d mt-3 text-3xl uppercase leading-[.98] sm:text-4xl md:text-5xl">
                <Split text="Dreamz" />
                <Split text="production house pvt Ltd" gold start={1} />
              </h2>
              <p className="mt-4 max-w-2xl text-sm font-light leading-7 text-white/65 md:text-base">
                A New Delhi event management and talent company, and the team behind every season of Bharat Designer Show.
              </p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="What Dreamz production house pvt Ltd does">
                {dreamzServices.map((sv) => (
                  <li key={sv} className="rounded-full border border-white/15 px-4 py-2 text-xs uppercase tracking-wider text-white/80 transition hover:border-[#c99824]/70 hover:text-[#f5d35e]">
                    {sv}
                  </li>
                ))}
              </ul>
              <p className="mt-6 flex items-start gap-2 text-sm font-light text-white/60">
                <span aria-hidden="true" className="text-[#f5d35e]">◆</span>
                {DREAMZ_ADDRESS}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                {DREAMZ_SITE ? (
                  <a href={DREAMZ_SITE} target="_blank" rel="noopener noreferrer" className="bds-gold-bg rounded-full px-7 py-3.5 text-sm font-medium text-black transition hover:brightness-110">
                    Visit Dreamz production house pvt Ltd
                  </a>
                ) : null}
                {socials.map(([label, url]) => (
                  <a key={label} href={url} target="_blank" rel="noopener noreferrer" className="rounded-full border border-[#c99824]/70 px-6 py-3 text-sm font-medium text-[#f5d35e] transition hover:bg-[#c99824]/20">
                    {label} ↗
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═════ 9 · TRUSTED BRANDS: partner spotlight cards + an "as seen in" press wall + sponsor call ═════ */}
        <section className="bds-gold-border relative overflow-hidden border-t bg-[#0b0b0b] py-16 text-white md:py-24" aria-label="Trusted brands">
          <div className="mx-auto max-w-7xl px-5 md:px-10">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <div>
                <Eyebrow reduced={reduced}>Partners, Sponsors & Media</Eyebrow>
                <h2 data-reveal="" className="bds-d mt-2 text-4xl uppercase leading-[.96] sm:text-5xl md:text-6xl">
                  <Split text="Trusted" />
                  <Split text="brands" gold start={1} />
                </h2>
              </div>
              <p className="max-w-xs text-sm font-light leading-7 text-white/60 md:text-base">The partners and press that stood behind Bharat Designer Show across every season.</p>
            </div>

            {/* partner spotlight cards */}
            <div className="grid gap-4 md:grid-cols-2">
              {partners.map((p, i) => (
                <article
                  key={p.name}
                  data-reveal=""
                  style={{ transitionDelay: `${i * 120}ms` }}
                  className="bds-rv bds-brand group relative overflow-hidden rounded-3xl border border-[#d4af37]/35 bg-gradient-to-br from-[#16120a] to-black p-7"
                >
                  <span className="bds-brand-shine pointer-events-none absolute inset-0" aria-hidden="true" />
                  <div className="relative flex items-center gap-4">
                    {p.logo ? (
                      <img src={p.logo} alt={`${p.name} logo`} className="h-20 w-20 rounded-full border border-[#d4af37]/60 bg-black object-contain p-2.5 transition duration-700 group-hover:rotate-[360deg]" />
                    ) : (
                      <span className="bds-gold-bg bds-d flex h-16 w-16 items-center justify-center rounded-full text-2xl text-black transition duration-700 group-hover:rotate-[360deg]">
                        {initials(p.name)}
                      </span>
                    )}
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#f5d35e]">{p.role}</span>
                  </div>
                  <p className="bds-d relative mt-8 text-2xl uppercase leading-tight md:text-3xl">{p.name}</p>
                  <span className="bds-gold-bg relative mt-6 block h-px w-12 transition-all duration-700 group-hover:w-full" />
                </article>
              ))}
              {/* become a sponsor */}
              <a
                href="/contact"
                data-reveal=""
                style={{ transitionDelay: '240ms' }}
                className="bds-rv group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-dashed border-[#d4af37]/50 p-7 transition hover:border-solid hover:bg-[#c99824]/10"
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full border border-dashed border-[#d4af37]/60 text-3xl text-[#f5d35e] transition duration-500 group-hover:rotate-90 group-hover:border-solid">+</span>
                <span>
                  <span className="bds-d mt-8 block text-2xl uppercase leading-tight md:text-3xl">Your brand here</span>
                  <span className="mt-2 flex items-center gap-2 text-sm font-light text-white/60">
                    Sponsor Season 04 in New Delhi <span className="text-[#f5d35e] transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </span>
              </a>
            </div>
          </div>

          {/* as seen in: press wall */}
          <div className="mt-16">
            <p className="mb-6 px-5 text-center text-[10px] font-bold uppercase tracking-[0.5em] text-white/50 md:px-10">As seen in</p>
            {[press, [...press].reverse()].map((row, ri) => (
              <div key={ri} className="bds-marquee overflow-hidden border-y border-white/10 py-4">
                <div className="bds-track flex w-max items-center gap-10 whitespace-nowrap" style={{ animation: `${ri ? 'bds-tickr' : 'bds-tick'} ${ri ? 46 : 40}s linear infinite` }}>
                  {[...row, ...row, ...row, ...row].map(({ name, url }, i) => (
                    <React.Fragment key={`${ri}-${i}`}>
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Read the ${name} article`}
                        /* the names repeat to fill the row: keyboards and screen readers get each one once */
                        aria-hidden={ri > 0 || i >= row.length || undefined}
                        tabIndex={ri > 0 || i >= row.length ? -1 : undefined}
                        className="bds-press bds-d text-4xl uppercase leading-none md:text-6xl"
                      >
                        {name}
                      </a>
                      <span className="text-[#d4af37]" aria-hidden="true">✦</span>
                    </React.Fragment>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

export default HomePage;