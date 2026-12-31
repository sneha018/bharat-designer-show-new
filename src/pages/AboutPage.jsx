import React from 'react';
import Meta from '../components/Meta.jsx';
/* Imported (not a "/src/..." string) so the photo also works after `npm run build` */
import sharadPhoto from '../assets/images/members/sarth.jpg';

/* the two photos at the top, from the public folder (tall photos fit best) */
const HERO_LEFT = '/hero/s310.JPG';
const HERO_RIGHT = '/hero/saa4.JPG';
/* the photo beside "The Magic of Indian Designs" */
const MAGIC_PHOTO = '/hero/s39.JPG';
/* the wide photo behind "Beyond the runway", and the one that closes the page */
const WIDE_PHOTO = '/hero/_Y7A7857.JPG';
const LAST_PHOTO = '/hero/r1.JPG';
/* the row of photos that drifts by before "What we believe" */
const drift = ['sb8', 'sc1', 'season31', 'saa8', 'saa4', 'sb10'].map((n) => `/hero/${n}.JPG`);

/* ═══════════════════════════════ CONTENT ═══════════════════════════════
   Word for word from the "About us" document. */

const began = [
  'Bharat Designer Show was founded by Sharad Chaudhary, its director. The first season was held on 10th, 11th and 12th January 2025 at Noida Film City.',
  'While India is rich in designers, many struggle to present their designs, establish themselves and engage with the industry, bridging the gap between up-coming designers and the established fashion sector and particularly from outside the sector. We wanted to help bridge that gap and that expanded our vision.',
  'Since starting with the runway, we have developed a broader vision which encompasses designer and college presentations, jewellery and accessories and brand and trade related activity. We believe that the future for fashion events goes well beyond the runway. Yes, people applaud – but a successful career involves much more than that.',
];

const magic = [
  'Every collection has a story of its own, a story of designers: Sketching the designs, holding fabric up to a window and turning stones to find the right look. Before there is a runway, some work late into the night to re-open and re-sew a garment – trying to get it ‘just right’.',
  'Bharat Designer Show is the door for those stories, hard-works and unsung efforts to get the limelight they deserve!',
  'We are an Indian fashion and lifestyle platform which gathers together designers, fashion institutes, models, jewellery and accessories designers, brands and industry experts. Some have extensive experience; others are new to presenting. But all have created something worthy of presentation.',
  'As significant as suitable lighting and a runway, proper presentation involves engaging an appropriate audience. Later, buyers seek further information, brands seek suitable partners and new designers identify mentors, possibly sitting just two seats away.',
];

const stageIntro = 'As there is no single entry to becoming a designer, we do not require people to use the same entry point to engage with us. Instead, our events are tailored to reflect where a designer is at:';
const stages = [
  { name: 'Students showcases', art: 'sketch', text: 'Fashion colleges and institutes present student collections, often for the first time, taking their designs out of the college and into the industry for which they were created.' },
  { name: 'Gen X designers', art: 'needle', text: 'A specially designated area for both the next generation of designers and for exploring new concepts.' },
  { name: 'Emerging designers', art: 'form', text: 'For nascent brands, an opportunity to present their designs, establish their identity and be recognised for it.' },
  { name: 'Experienced designers', art: 'gown', text: 'High-quality runway events for recognised and experienced designers – recognising their skills and achievements.' },
  { name: 'Jewellery designers', art: 'necklace', text: 'Far from being an ‘afterthought’, jewellery designers present their work as a key area of specialism.' },
  { name: 'Accessories', art: 'bag', text: 'From handbags and shoes to other key items, accessories play a key role in defining an overall style.' },
];
const stageOutro = 'Designers enter via our registration process and are chosen based on their portfolio, modelling ability, and understanding of and originality in their designs. They also undergo assessment on their professional background, appropriateness for specific categories and preparedness to present. Again, we are not looking for a particular style or aesthetic, rather, we seek distinctive perspectives.';

const beyond = [
  'The runway is where designers present their collections, the entrance. Our event areas provide a space for people to come nearer and engage with the work.',
  'We cater for fashion, jewellery, accessories, beauty, cosmetics and lifestyle as well as trade and brand related organisations. People can examine garments, for example, and ask about how they were created. They can also talk directly to designers. For exhibitors, this provides direct access to key people.',
  'Meanwhile, behind the scenes, designers meet brands, colleges meet industry professionals and retailers and buyers meet designers. Again, not all will form new partnerships – but all new partnerships originate in such meetings.',
];

const people = [
  {
    title: 'Wearing', gold: 'the clothes', art: 'rail',
    text: [
      'A garment on a rail is only part of a story. Models complete it.',
      'Models play a key role at Bharat Designer Show and we do not charge them to take part. Models use our process to apply and are chosen on the basis of their portfolio, modelling skills, personality, experience and appropriateness for particular collections, as well as their dedication and professionalism. Selected models then attend designer fitting sessions and runway events.',
      'Runway experience, working with designers, professional photographs and videos and an insight into behind-the-scenes operations are just some of the benefits. For new models, this may help to create a portfolio. For more experienced models, it provides another valuable experience.',
    ],
  },
  {
    title: 'For', gold: 'Institutes', art: 'machine',
    text: [
      'A classroom can teach students how to create clothing, use colour and fabric but they cannot replicate the moment just before a collection is presented. To help, we work with colleges to provide students with this experience, allowing them to present collections, represent their college and meet recognised designers and industry professionals. Students also take away photographs of their work and a better understanding of how they wish to progress.',
    ],
  },
  {
    title: 'For', gold: 'brands', art: 'perfume',
    text: [
      'Brands come to Bharat Designer Show to be involved in, rather than merely associated with, our events.',
      'A variety of partnership options exist – including title, powered-by, associate and category support and formal partnerships relating to specific sectors such as fashion, beauty, jewellery, cars, hospitality and media. Partners may also benefit from branding, runway links, dedicated areas and on-site activities as well as product tasting and promotion – and online, social media and press promotion. Again, each brand has different objectives and we tailor our support to meet these. For example, a beauty brand may wish to offer products for people to test; a car brand may wish to be present and create a particular feeling; and a new lifestyle brand may simply wish to be recognised. We start by establishing what a brand wants.',
    ],
  },
];

const beliefs = [
  { name: 'Creativity', text: 'Originality drives everything. We wish to provide a platform to recognise and celebrate it.' },
  { name: 'Opportunity', text: 'Designers should not have to become well-known before being given the opportunity to present their work.' },
  { name: 'Professionality', text: 'Both new and experienced designers deserve to present their work to a high standard and to engage with us on well-defined bases.' },
  { name: 'Openness', text: 'Even high quality events can be open to all. Our event is open to designers at various points in their careers and to colleges which train future designers.' },
  { name: 'Connection', text: 'Fashion is a collaborative process. It thrives when people connect.' },
];

const ahead = 'For now, we are focusing on India and enhancing our presence in key fashion and trade locations\u00a0–';
const cities = ['Delhi', 'Mumbai', 'Bengaluru', 'Hyderabad', 'Kolkata', 'Chennai', 'Ahmedabad', 'Jaipur'];
const aheadNext = 'We also welcome designers from across the country’s diverse fashion regions.';
const future = [
  'Over the next three to five years we plan to extend the show to additional cities, further develop links with key colleges and expand jewellery and accessories events. We also aim to attract both national and international recognised designers and establish international partnerships. We aspire to establish Bharat Designer Show as a key event for designers, brands, models and industry professionals.',
  'As mentioned, such aspirations are realised progressively.',
  'One well-lit runway at a time. One debut collection. And one ‘first’ which opens the way to something more.',
];

const join = [
  { who: 'If you are a designer', what: 'show us your work.', href: '/registration' },
  { who: 'If you are a model', what: 'walk for us.', href: '/registration' },
  { who: 'If you are a teacher', what: 'bring your students.', href: '/contact' },
  { who: 'If you run a brand', what: 'allow us to help identify the best way to present it.', href: '/contact' },
  { who: 'And if you enjoy seeing how Indian fashion continually re-defines itself', what: 'sit down with us.', href: '/contact' },
];
const lastWords = 'Already, someone is working on the next collection. We would like to be there when it comes out.';
const signOff = 'Bharat Designer Show – honouring Indian fashion and design.';

/* ═══════════════════════════════ SMALL PARTS ═══════════════════════════════ */

/* true when the visitor has asked the device for less movement */
function useReduced() {
  const [reduced, setReduced] = React.useState(false);
  React.useEffect(() => {
    const m = window.matchMedia('(prefers-reduced-motion: reduce)');
    const set = () => setReduced(m.matches);
    set();
    m.addEventListener?.('change', set);
    return () => m.removeEventListener?.('change', set);
  }, []);
  return reduced;
}

/* adds .is-in to every [data-in] when it scrolls into view */
function useReveal(root) {
  React.useEffect(() => {
    const els = [...(root.current?.querySelectorAll('[data-in]') || [])];
    if (!('IntersectionObserver' in window)) {
      els.forEach((e) => e.classList.add('is-in'));
      return undefined;
    }
    const io = new IntersectionObserver(
      (list) =>
        list.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [root]);
}

/* calls fn(progress 0..1) while the element crosses the screen */
function useScroll(ref, fn, from = 0.9, to = 0.35) {
  const cb = React.useRef(fn);
  cb.current = fn;
  React.useEffect(() => {
    let raf = 0;
    const run = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const b = el.getBoundingClientRect();
      const h = window.innerHeight;
      const start = h * from;
      const end = h * to;
      cb.current(Math.min(1, Math.max(0, (start - b.top) / Math.max(1, start - end))));
    };
    const ask = () => {
      if (!raf) raf = requestAnimationFrame(run);
    };
    run();
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', ask);
      window.removeEventListener('resize', ask);
    };
  }, [ref, from, to]);
}

/* a heading whose words rise one after the other */
function Title({ white, gold, className = '' }) {
  const a = white.split(' ');
  const word = (w, i, g) => (
    <React.Fragment key={`${w}${i}`}>
      <span className="ab-mask">
        <span className={`ab-word ${g ? 'ab-gold' : ''}`} style={{ transitionDelay: `${i * 90}ms` }}>{w}</span>
      </span>{' '}
    </React.Fragment>
  );
  return (
    <h2 data-in="" className={`bds-d text-4xl uppercase leading-[.98] sm:text-5xl lg:text-6xl ${className}`}>
      {a.map((w, i) => word(w, i, false))}
      {/* the golden words stay together on one line when they fit */}
      <span className="inline-block">{gold.split(' ').map((w, i) => word(w, a.length + i, true))}</span>
    </h2>
  );
}

/* the photo opens from a small window to the full width of the screen */
function OpeningPhoto({ src, alt, reduced }) {
  const box = React.useRef(null);
  const img = React.useRef(null);
  useScroll(
    box,
    (p) => {
      const q = reduced ? 1 : p;
      box.current.style.clipPath = `inset(${(1 - q) * 12}% ${(1 - q) * 24}%)`;
      if (img.current) img.current.style.transform = `scale(${1.18 - q * 0.18})`;
    },
    0.95,
    0.12,
  );
  return (
    <div ref={box} className="h-[62svh] overflow-hidden bg-[#111] md:h-[92svh]">
      <img ref={img} src={src} alt={alt} loading="lazy" className="h-full w-full object-cover object-[50%_70%]" />
    </div>
  );
}

/* gold line drawings, all in one hand: they draw themselves when they come into view */
const art = {
  sketch: ['M48 26h104v148H48z', 'M84 18h32v14H84z', 'M97 52a6 7 0 1 0 6 0', 'M100 64v6', 'M88 74q12 -6 24 0l-5 26h-14z', 'M88 74l-9 26M112 74l9 26', 'M93 100q-6 30 -16 54q23 9 46 0q-10 -24 -16 -54', 'M100 102v54M92 112l-6 43M108 112l6 43', 'M170 78l-34 72l-3 14l11 -9l34 -72z', 'M165 88l8 4'],
  needle: ['M150 22q9 5 5 15L74 168l-6 10l1 -12L141 27q4 -6 9 -5z', 'M148 33l-7 12', 'M146 38C116 20 70 26 60 56s28 44 54 34s50 6 44 34s-44 34 -62 20s-52 -10 -66 12', 'M122 150a15 15 0 1 0 30 0a15 15 0 1 0 -30 0', 'M131 145h.1M143 145h.1M131 156h.1M143 156h.1'],
  form: ['M93 24h14v-5a7 7 0 1 0 -14 0z', 'M88 36q12 6 24 0l-2 -12H90z', 'M88 36q-4 12 -22 16q-8 14 -2 32q10 14 11 28q-9 16 -11 32h72q-2 -16 -11 -32q1 -14 11 -28q6 -18 -2 -32q-18 -4 -22 -16', 'M100 40v104', 'M75 112q25 7 50 0', 'M64 84q36 10 72 0', 'M100 144v26', 'M100 170l-26 14M100 170l26 14M100 170v14', 'M66 52q14 10 34 34q20 -24 34 -34'],
  gown: ['M84 24q2 14 -2 24l6 26h24l6 -26q-4 -10 -2 -24', 'M84 24q16 22 32 0', 'M87 74h26v7H87z', 'M87 81C74 112 48 144 32 170q68 22 136 0C152 144 126 112 113 81', 'M94 82C88 118 76 150 66 177M106 82c6 36 18 68 28 95M100 82v99', 'M38 160q62 20 124 0', 'M52 164l4 6l4 -5M78 169l4 6l4 -6M114 169l4 6l4 -6M140 165l4 5l4 -6', 'M82 48q-18 16 -20 42M118 48q18 16 20 42'],
  necklace: ['M44 22C40 96 66 132 100 134s60 -38 56 -112', 'M56 22C54 84 74 116 100 118s46 -34 44 -96', 'M100 134l13 15l-13 21l-13 -21z', 'M100 170v5M100 184a4 4 0 1 0 0 -9a4 4 0 1 0 0 9', 'M87 149h26M94 149l6 21l6 -21M94 149l6 -15l6 15', 'M74 127l-3 9a5 5 0 1 0 6 2zM126 127l3 9a5 5 0 1 1 -6 2z', 'M56 107l-6 7a5 5 0 1 0 6 4zM144 107l6 7a5 5 0 1 1 -6 4z', 'M46 80l-8 4a4 4 0 1 0 4 6zM154 80l8 4a4 4 0 1 1 -4 6z'],
  bag: ['M34 84h92l10 66q1 8 -7 8H31q-8 0 -7 -8z', 'M54 84C52 34 108 34 106 84', 'M62 84c0 -36 36 -36 36 0', 'M29 112q51 16 102 0', 'M73 110h14v18H73z', 'M80 116v6', 'M112 176q24 -2 38 -20q8 -12 24 -44l12 6q-6 22 -4 58h-6q-2 -20 -6 -26q-16 24 -34 28h-20q-6 0 -4 -2z', 'M150 156q8 4 18 -4'],
  rail: ['M22 40h156M34 40v136M166 40v136M22 176h24M154 176h24', 'M34 158h132', 'M72 40v7q0 4 4 6l20 12M72 53l-20 12', 'M52 65q-6 4 -5 12l6 4l3 57h34l3 -57l6 -4q1 -8 -5 -12q-10 -6 -14 -2q-8 6 -16 0q-6 -4 -14 2z', 'M72 72v66M58 84h28', 'M124 40v7q0 4 4 6l16 11M124 53l-18 11', 'M108 64q4 14 2 26l28 0q-2 -12 4 -26q-16 14 -34 0z', 'M110 90q-4 30 -12 52q26 8 52 0q-8 -22 -12 -52', 'M118 90q-2 28 -6 54M130 90q2 28 6 54M124 90v55'],
  machine: ['M20 150h160v18H20z', 'M150 150V86H72v18H46V70q0 -14 14 -14h96q16 0 16 16v78', 'M46 104h26M52 104v14h14v-14', 'M59 118v26M55 118v8M63 118v8', 'M50 145h20', 'M172 82h8v26h-8', 'M96 56V44h14v12M99 44v-8h8v8', 'M103 36C84 24 58 34 59 56', 'M132 71a8 8 0 1 0 16 0a8 8 0 1 0 -16 0M136 71h8', 'M84 71h34', 'M20 150q-6 -18 8 -22q12 -2 22 6', 'M34 159h132'],
  perfume: ['M44 82h64q10 0 10 10v72q0 10 -10 10H44q-10 0 -10 -10V92q0 -10 10 -10z', 'M62 82V66h28v16', 'M58 66V42h36v24z', 'M64 74h24', 'M34 112q42 12 84 0', 'M56 126h40v28H56zM64 140h24', 'M138 174v-46h30v46z', 'M142 128v-28h22v28', 'M145 100V74q2 -14 16 -18v44', 'M138 140h30M138 146h30', 'M126 42v14M119 49h14M150 28v10M145 33h10'],
};

function GoldArt({ name, big = false }) {
  return (
    <svg viewBox="0 0 200 200" className={`ab-art ${big ? 'h-52 w-52 md:h-64 md:w-64 lg:h-72 lg:w-72' : 'h-28 w-28 md:h-32 md:w-32'}`} fill="none" stroke="url(#ab-art-gold)" strokeWidth={big ? 1.3 : 1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <defs>
        <linearGradient id="ab-art-gold" gradientUnits="userSpaceOnUse" x1="20" y1="20" x2="180" y2="180">
          <stop offset="0" stopColor="#c08a22" />
          <stop offset=".5" stopColor="#f7df86" />
          <stop offset="1" stopColor="#c99824" />
        </linearGradient>
      </defs>
      {art[name].map((d, i) => (
        <path key={d} d={d} pathLength="1" style={{ transitionDelay: `${i * 130}ms` }} />
      ))}
    </svg>
  );
}

/* the six kinds of designers, six equal boxes */
function Stages() {
  return (
    <ul className="mt-12 grid border-l border-t border-[#c99824]/50 sm:grid-cols-2 md:mt-16 lg:grid-cols-3">
      {stages.map((x) => (
        <li key={x.name} data-in="" className="ab-box relative overflow-hidden border-b border-r border-[#c99824]/50 p-6 md:p-8">
          <span className="ab-gold-bg ab-box-fill absolute inset-0" aria-hidden="true" />
          <div className="relative">
            <GoldArt name={x.art} />
            <h3 className="ab-box-t bds-d mt-6 text-xl uppercase leading-none md:mt-7 md:text-2xl">{x.name}</h3>
            <p className={`ab-box-t ${body} mt-3`}>{x.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/* a wide row that fills with gold under the mouse */
function GoldRow({ href, left, right }) {
  const inside = (
    <>
      <span className="ab-gold-bg ab-fill absolute inset-0" aria-hidden="true" />
      <span className="ab-row-in relative grid gap-2 md:grid-cols-2 md:items-center md:gap-14 lg:gap-24">
        {left}
        {right}
      </span>
    </>
  );
  const cls = 'ab-row relative block overflow-hidden py-5 md:py-6';
  return <li className="border-b border-[#c99824]/50">{href ? <a href={href} className={cls}>{inside}</a> : <div className={cls}>{inside}</div>}</li>;
}

/* ═══════════════════════════════ PAGE ═══════════════════════════════
   `bds-d` is the home page heading font, so both pages always match. */

const wrap = 'mx-auto max-w-[1400px] px-5 md:px-10';
const body = 'text-sm font-light leading-7 text-white/70 md:text-base';

function AboutPage() {
  const root = React.useRef(null);
  const reduced = useReduced();
  useReveal(root);
  return (
    <>
      <Meta
        title="About | Bharat Designer Show"
        description="Bharat Designer Show is an Indian fashion and lifestyle platform founded by Sharad Chaudhary, bringing designers, institutes, models and brands together on one stage."
      />

      <style>{`
        /* the same golden as the home page */
        .ab-gold { background-image: linear-gradient(115deg, #b07c1c 0%, #f3d568 48%, #c59320 100%); -webkit-background-clip: text; background-clip: text; color: transparent; }
        .ab-gold-bg { background-image: linear-gradient(115deg, #8a5c10 0%, #b98320 22%, #f3d568 50%, #c99824 76%, #8f6212 100%); }
        /* headings rise word by word */
        .ab-mask { display: inline-block; overflow: hidden; vertical-align: top; padding-bottom: .06em; }
        .ab-word { display: inline-block; transform: translateY(110%); transition: transform 1s cubic-bezier(.16,1,.3,1); }
        .is-in .ab-word { transform: none; }
        /* words and photos come in */
        .ab-up { opacity: 0; transform: translateY(28px); transition: opacity 1s, transform 1s cubic-bezier(.16,1,.3,1); }
        .ab-up.is-in { opacity: 1; transform: none; }
        /* the frame itself is never clipped, or the browser would not see it arrive */
        .ab-curtain > * { clip-path: inset(0 0 100% 0); transition: clip-path 1.3s cubic-bezier(.77,0,.18,1), transform 1.8s cubic-bezier(.16,1,.3,1); }
        .ab-curtain > img { transform: scale(1.12); }
        .ab-curtain.is-in > * { clip-path: inset(0); transform: none; }
        /* the six boxes and their line drawings */
        .ab-art path { stroke-dasharray: 1; stroke-dashoffset: 1; transition: stroke-dashoffset 1.6s cubic-bezier(.6,0,.2,1), stroke .4s; }
        .is-in .ab-art path { stroke-dashoffset: 0; }
        .ab-box-fill { transform: scaleY(0); transform-origin: bottom; transition: transform .6s cubic-bezier(.77,0,.18,1); }
        .ab-box-t { transition: color .35s; }
        @media (hover: hover) {
          .ab-box:hover .ab-box-fill { transform: none; }
          .ab-box:hover .ab-box-t { color: #000; }
          .ab-box:hover .ab-art path { stroke: #000; transition-delay: 0s !important; }
        }

        /* the drifting photos */
        .ab-drift { display: flex; width: max-content; animation: ab-drift 60s linear infinite; }
        .ab-drift:hover { animation-play-state: paused; }
        @keyframes ab-drift { to { transform: translateX(-50%); } }
        /* golden rows */
        .ab-fill { transform: scaleX(0); transform-origin: left; transition: transform .6s cubic-bezier(.77,0,.18,1); }
        .ab-row-in, .ab-row-in * { transition: color .35s, padding .6s cubic-bezier(.16,1,.3,1); }
        @media (hover: hover) {
          .ab-row:hover .ab-fill { transform: none; }
          .ab-row:hover .ab-row-in, .ab-row:hover .ab-row-in * { color: #000; }
          .ab-row:hover .ab-row-in { padding-left: 1.25rem; }
        }
        .ab-row:focus-visible .ab-fill { transform: none; }
        .ab-row:focus-visible .ab-row-in * { color: #000; }
        .ab-city { transition: color .3s; }
        .ab-city:hover { color: #f3d568; }
        @keyframes ab-in { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
        .ab-in { animation: ab-in 1s cubic-bezier(.16,1,.3,1) both; }
        @media (prefers-reduced-motion: reduce) {
          .ab-word, .ab-up, .ab-curtain > * { transform: none !important; opacity: 1; clip-path: none !important; transition: none; }
          .ab-in, .ab-drift { animation: none; }
          .ab-art path { stroke-dashoffset: 0; transition: none; }
        }
      `}</style>

      <main ref={root} className="bg-black text-white [overflow-x:clip]">
        {/* ═════ HERO: the words between two photos ═════ */}
        <section className="mx-auto grid max-w-[1400px] grid-cols-2 items-center gap-x-3 gap-y-10 px-5 pt-28 md:grid-cols-[1fr_1.4fr_1fr] md:gap-x-8 md:px-10 md:pt-32 lg:gap-x-10">
          <div className="ab-in order-2 aspect-[2/3] overflow-hidden bg-[#111] md:order-1" style={{ animationDelay: '.15s' }}>
            <img src={HERO_LEFT} alt="Model in a red and gold lehenga on the runway" className="h-full w-full object-cover" />
          </div>
          <div className="ab-in order-1 col-span-2 text-center md:order-2 md:col-span-1">
            <h1 className="bds-d text-[clamp(1.9rem,9.6vw,3.6rem)] uppercase leading-[.98] md:text-[clamp(1.7rem,3.65vw,3.6rem)]">
              About Bharat
              <br />
              <span className="ab-gold">Designer Show</span>
            </h1>
            <p className="mx-auto mt-5 max-w-lg text-sm font-light leading-7 text-white/70 md:mt-6 md:text-base">
              An Indian fashion and lifestyle platform that brings designers, fashion institutes, models and brands together on one stage.
            </p>
            <a href="/registration" className="ab-gold-bg mt-8 inline-block rounded-full px-9 py-4 text-sm font-medium text-black transition hover:brightness-110">
              Register now
            </a>
          </div>
          <div className="ab-in order-3 aspect-[2/3] overflow-hidden bg-[#111]" style={{ animationDelay: '.15s' }}>
            <img src={HERO_RIGHT} alt="Model in a golden dress on the runway" className="h-full w-full object-cover" />
          </div>
        </section>

        {/* ═════ WHY WE BEGAN ═════ */}
        <section className="py-16 md:py-24">
          <div className={`${wrap} grid items-center gap-10 lg:grid-cols-2 lg:gap-24`}>
            <div data-in="" className="ab-curtain aspect-[4/5] overflow-hidden">
              <img src={sharadPhoto} alt="Sharad Chaudhary, founder and director of Bharat Designer Show" className="h-full w-full object-cover object-top" />
            </div>
            <div>
              <Title white="Why we" gold="began" />
              <p data-in="" className="ab-up mt-6 border-l border-[#c99824] pl-4 text-base leading-7 text-white md:mt-8 md:text-lg md:leading-8">{began[0]}</p>
              <div data-in="" className={`ab-up ${body} mt-7 space-y-5`}>
                <p>{began[1]}</p>
                <p>{began[2]}</p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════ THE MAGIC OF INDIAN DESIGNS ═════ */}
        <section className="border-t border-[#c99824]/50 bg-[#0b0b0b] py-16 md:py-24">
          <div className={`${wrap} grid items-center gap-10 lg:grid-cols-2 lg:gap-24`}>
            <div>
              <Title white="The Magic of" gold="Indian Designs" />
              <p data-in="" className="ab-up mt-6 text-base leading-7 text-white md:mt-8 md:text-lg md:leading-8">{magic[0]}</p>
              <p data-in="" className="ab-up my-6 border-y border-[#c99824]/50 py-5 text-base leading-7 text-[#f3d568] md:my-7 md:text-lg md:leading-8">{magic[1]}</p>
              <div data-in="" className={`ab-up ${body} space-y-5`}>
                <p>{magic[2]}</p>
                <p>{magic[3]}</p>
              </div>
            </div>
            <div data-in="" className="ab-curtain aspect-[4/5] overflow-hidden">
              <img src={MAGIC_PHOTO} alt="Model in a golden gown on the runway, others behind her" className="h-full w-full object-cover object-[52%_50%]" />
            </div>
          </div>
        </section>

        {/* ═════ A PLACE FOR EVERY STAGE ═════ */}
        <section className="py-16 md:py-24">
          <div className={wrap}>
            <Title white="A place for" gold="every stage" />
            <p data-in="" className={`ab-up ${body} mt-6 max-w-3xl md:mt-8`}>{stageIntro}</p>
            <Stages />
            <p data-in="" className={`ab-up ${body} mt-10 max-w-5xl md:mt-14`}>{stageOutro}</p>
          </div>
        </section>

        {/* ═════ BEYOND THE RUNWAY: the photo opens to the full screen ═════ */}
        <section className="pb-16 md:pb-24">
          <OpeningPhoto src={WIDE_PHOTO} alt="Models in white and silver lehengas under the stage lights" reduced={reduced} />
          <div className={`${wrap} mt-12 md:mt-16`}>
            <Title white="Beyond" gold="the runway" />
            <div data-in="" className={`ab-up ${body} mt-7 grid gap-6 md:mt-10 md:grid-cols-3 md:gap-12`}>
              {beyond.map((p) => <p key={p}>{p}</p>)}
            </div>
          </div>
        </section>

        {/* ═════ MODELS, INSTITUTES, BRANDS: a line drawing beside the words ═════ */}
        <section className="border-t border-[#c99824]/50 bg-[#0b0b0b]">
          <div className={wrap}>
            {people.map((x, i) => (
              <article key={x.gold} className={`grid items-center gap-8 py-14 md:py-16 lg:grid-cols-2 lg:gap-24 ${i ? 'border-t border-[#c99824]/50' : ''}`}>
                <div data-in="" className={`flex justify-center ${i % 2 ? 'lg:order-2' : ''}`}>
                  <GoldArt name={x.art} big />
                </div>
                <div>
                  <Title white={x.title} gold={x.gold} />
                  <div data-in="" className={`ab-up ${body} mt-6 space-y-5 md:mt-8`}>
                    {x.text.map((p) => <p key={p}>{p}</p>)}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ═════ PHOTOS DRIFTING BY ═════ */}
        <div className="overflow-hidden" aria-hidden="true">
          <div className="ab-drift">
            {[...drift, ...drift].map((src, i) => (
              <div key={i} className="mr-3 aspect-[3/4] w-[46vw] shrink-0 overflow-hidden bg-[#111] sm:w-[30vw] lg:mr-4 lg:w-[20vw]">
                <img src={src} alt="" loading="lazy" className="h-full w-full object-cover object-[50%_35%]" />
              </div>
            ))}
          </div>
        </div>

        {/* ═════ WHAT WE BELIEVE ═════ */}
        <section className="border-t border-[#c99824]/50 py-16 md:py-24">
          <div className={wrap}>
            <Title white="What we" gold="believe" />
            <ul className="mt-9 border-t border-[#c99824]/50 md:mt-14">
              {beliefs.map((b) => (
                <GoldRow
                  key={b.name}
                  left={<h3 className="bds-d text-xl uppercase leading-none md:text-3xl">{b.name}</h3>}
                  right={<p className={body}>{b.text}</p>}
                />
              ))}
            </ul>
          </div>
        </section>

        {/* ═════ LOOKING AHEAD: the cities in big letters ═════ */}
        <section className="border-t border-[#c99824]/50 bg-[#0b0b0b] py-16 md:py-24">
          <div className={wrap}>
            <Title white="Looking" gold="ahead" />
            <p data-in="" className={`ab-up ${body} mt-6 max-w-3xl md:mt-8`}>{ahead}</p>
            <ul data-in="" className="ab-up mt-9 flex flex-wrap items-center gap-x-4 gap-y-3 md:mt-10 md:gap-x-7 md:gap-y-5">
              {cities.map((c, i) => (
                <li key={c} className="bds-d ab-city flex items-center gap-5 text-xl uppercase leading-none md:gap-7 md:text-3xl lg:text-4xl">
                  {c}
                  {i < cities.length - 1 && <span className="ab-gold-bg h-1.5 w-1.5 rotate-45 md:h-2 md:w-2" aria-hidden="true" />}
                </li>
              ))}
            </ul>
            <p data-in="" className={`ab-up ${body} mt-9 max-w-3xl md:mt-12`}>{aheadNext}</p>
            <div data-in="" className="ab-up mt-10 grid gap-6 border-t border-[#c99824]/50 pt-8 md:mt-14 md:grid-cols-2 md:gap-14 md:pt-10 lg:gap-24">
              <p className={body}>{future[0]}</p>
              <div>
                <p className={body}>{future[1]}</p>
                <p className="mt-3 text-base leading-7 text-[#f3d568] md:text-lg md:leading-8">{future[2]}</p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════ JOIN US ═════ */}
        <section className="border-t border-[#c99824]/50 py-16 md:py-24">
          <div className={wrap}>
            <Title white="Join us in this" gold="Amazing Journey" />
            <ul className="mt-9 border-t border-[#c99824]/50 md:mt-14">
              {join.map((j) => (
                <GoldRow
                  key={j.who}
                  href={j.href}
                  left={<span className="text-sm font-light leading-7 text-white/70 md:text-base">{j.who}</span>}
                  right={
                    <span className="flex items-center justify-between gap-5">
                      <span className="bds-d text-lg uppercase leading-tight md:text-2xl">{j.what}</span>
                      <span className="text-xl text-[#f3d568]" aria-hidden="true">→</span>
                    </span>
                  }
                />
              ))}
            </ul>
          </div>
        </section>

        {/* ═════ LAST WORDS ═════ */}
        {/* <section className="pt-4 text-center md:pt-8">
          <div className={wrap}>
            <Title white="Let’s Celebrate" gold="fashion together!" />
            <p data-in="" className={`ab-up ${body} mx-auto mt-6 max-w-2xl [text-wrap:balance]`}>{lastWords}</p>
            <p className="mt-4 text-sm text-[#f3d568] md:text-base">{signOff}</p>
            <a href="/registration" className="ab-gold-bg mt-8 inline-block rounded-full px-9 py-4 text-sm font-medium text-black transition hover:brightness-110">
              Register now
            </a>
          </div>
          
        </section> */}
      </main>
    </>
  );
}

export default AboutPage;