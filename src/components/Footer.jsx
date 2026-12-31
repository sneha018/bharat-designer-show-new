import React from 'react';
import logo from '../assets/images/bharat-logo png.png';

const PHONES = [
  { display: '+91 72481 11136', e164: '917248111136' },
  { display: '+91 72481 11146', e164: '917248111146' },
];
const emailAddress = 'bharatdesigners26@gmail.com'; // Replace with your real email

/* the official Dreamz logo: public/logo/dreamz-logo.png.webp */
const DREAMZ_LOGO = '/logo/dreamz-logo.png.webp';
const DREAMZ_SITE = 'https://www.dreamzproductionhouse.com/';

const columns = [
  {
    title: 'Explore',
    links: [
      { name: 'Home', href: '/' },
      { name: 'About', href: '/about' },
      { name: 'Schedule', href: '/schedule' },
      { name: 'Designers', href: '/designers' },
      { name: 'Gallery', href: '/gallery' },
      { name: 'Sponsors', href: '/sponsors' },
      { name: 'Registration', href: '/registration' },
      { name: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Seasons',
    links: [
      { name: 'Season 1', href: '/season1' },
      { name: 'Season 2', href: '/season2' },
      { name: 'Season 3', href: '/season3' },
      { name: 'Season 4', href: '/registration', soon: true },
    ],
  },
  {
    title: 'Talent',
    links: [
      { name: 'Models', href: '/models' },
      { name: 'Show Directors', href: '/show-directors' },
      { name: 'Hair and Makeup', href: '/hair-and-makeup' },
      { name: 'Model Manager', href: '/model-manager' },
      { name: 'Backstage Managers', href: '/backstage-managers' },
      { name: 'Stylists', href: '/stylists' },
    ],
  },
];

/* ═════ SOCIAL LINKS: add or change them here; an empty link hides its icon ═════ */
const showSocials = [
  { name: 'Instagram', href: 'https://www.instagram.com/bharat_designer_show/' },
  { name: 'WhatsApp', href: `https://wa.me/${PHONES[0].e164}` },
  { name: 'Facebook', href: '' },
  { name: 'YouTube', href: '' },
];
const dreamzSocials = [
  { name: 'Instagram', href: 'https://www.instagram.com/dreamzproductionhouse_/' },
  { name: 'Facebook', href: 'https://www.facebook.com/dreamzproductionhouse/' },
  { name: 'YouTube', href: 'https://www.youtube.com/channel/UCfaL-e9QkEGaDUjFvw7rBBw' },
  { name: 'X', href: 'https://twitter.com/dreamz_pr_house' },
];

const icons = {
  Instagram: 'M7.500 2h9A5.500 5.500 0 0 1 22 7.500v9a5.500 5.500 0 0 1-5.500 5.500h-9A5.500 5.500 0 0 1 2 16.500v-9A5.500 5.500 0 0 1 7.500 2zm0 2A3.500 3.500 0 0 0 4 7.500v9A3.500 3.500 0 0 0 7.500 20h9a3.500 3.500 0 0 0 3.500-3.500v-9A3.500 3.500 0 0 0 16.500 4zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.250-3.500a1.250 1.250 0 1 1 0 2.500 1.250 1.250 0 0 1 0-2.500z',
  WhatsApp: 'M12.012 2c-5.506 0-9.989 4.478-9.989 9.984 0 1.76.459 3.474 1.33 4.982l-1.413 5.161 5.283-1.386a9.948 9.948 0 004.789 1.228h.004c5.505 0 9.988-4.478 9.988-9.984 0-2.668-1.039-5.176-2.927-7.063a9.9 9.9 0 00-7.065-2.922zm5.666 14.195c-.24.674-1.398 1.285-1.936 1.341-.538.057-1.243.255-4.148-.912-3.486-1.401-5.719-4.945-5.892-5.176-.173-.231-1.412-1.88-1.412-3.585 0-1.705.892-2.544 1.21-2.891.317-.347.692-.433.923-.433.231 0 .462.002.663.012.212.01.498-.08.779.593.288.692.98 2.399 1.066 2.572.086.173.144.375.029.606-.115.231-.173.375-.346.577-.173.202-.365.423-.521.568-.173.161-.353.336-.152.682.202.346.897 1.48 1.926 2.397 1.322 1.179 2.438 1.545 2.784 1.718.346.173.548.144.75-.087.202-.231.865-1.01 1.096-1.357.231-.346.462-.288.779-.173.317.115 2.019.952 2.365 1.125.346.173.577.26.663.404.087.144.087.837-.153 1.511z',
  Facebook: 'M13.500 21v-7.500H16l.400-3h-2.900V8.600c0-.900.300-1.500 1.500-1.500h1.600V4.400c-.300 0-1.200-.100-2.300-.100-2.300 0-3.800 1.400-3.800 3.900v2.300H8v3h2.500V21h3z',
  YouTube: 'M21.600 7.200a2.500 2.500 0 0 0-1.760-1.770C18.250 5 12 5 12 5s-6.250 0-7.840.430A2.500 2.500 0 0 0 2.400 7.200C2 8.800 2 12 2 12s0 3.200.400 4.800a2.500 2.500 0 0 0 1.760 1.770C5.750 19 12 19 12 19s6.250 0 7.840-.430a2.500 2.500 0 0 0 1.760-1.770C22 15.200 22 12 22 12s0-3.200-.400-4.800zM10 15V9l5.200 3z',
  X: 'M17.750 3h3.070l-6.700 7.660L22 21h-6.170l-4.830-6.320L5.470 21H2.400l7.170-8.190L2 3h6.330l4.370 5.770zm-1.080 16.200h1.700L7.400 4.700H5.570z',
};

function Social({ list, of }) {
  return (
    <ul className="flex flex-wrap gap-2.5">
      {list.filter((s) => s.href).map((s) => (
        <li key={s.name}>
          <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${of} on ${s.name}`} title={s.name} className="bfm-social flex h-11 w-11 items-center justify-center rounded-full border border-[#c99824]/70 text-[#f5d35e]">
            <svg viewBox="0 0 24 24" className="relative h-[18px] w-[18px] fill-current" aria-hidden="true">
              <path d={icons[s.name]} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}

function Footer() {
  const toTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <footer className="bfm relative overflow-hidden bg-black text-white">
      <style>{`
        /* the same golden as the home page; bds-d is the home page heading font */
        .bfm-gold-bg { background-image: linear-gradient(115deg, #8a5c10 0%, #b98320 22%, #f3d568 50%, #c99824 76%, #8f6212 100%); }
        .bfm-gold-text { background-image: linear-gradient(115deg, #b07c1c 0%, #f3d568 48%, #c59320 100%); -webkit-background-clip: text; background-clip: text; color: transparent; }
        .bfm-link { position: relative; transition: color .3s; }
        .bfm-link::after { content: ''; position: absolute; left: 0; bottom: -3px; height: 1px; width: 100%; background: #f3d568; transform: scaleX(0); transform-origin: right; transition: transform .4s cubic-bezier(.16,1,.3,1); }
        .bfm-link:hover, .bfm-link:focus-visible { color: #f3d568; }
        .bfm-link:hover::after, .bfm-link:focus-visible::after { transform: scaleX(1); transform-origin: left; }
        .bfm-social { position: relative; overflow: hidden; transition: color .3s; }
        .bfm-social::before { content: ''; position: absolute; inset: -1px; background: linear-gradient(115deg, #b98320, #f3d568 50%, #c99824); transform: translateY(102%); transition: transform .45s cubic-bezier(.16,1,.3,1); }
        .bfm-social:hover, .bfm-social:focus-visible { color: #000; }
        .bfm-social:hover::before, .bfm-social:focus-visible::before { transform: none; }
        .bfm-dreamz { aspect-ratio: 451 / 128; clip-path: polygon(0 0, 100% 0, 100% 55%, 94.6% 65%, 94.6% 100%, 0 100%); }
        .bfm-dreamz img { position: absolute; left: -68.96%; top: -61.7%; width: 226.16%; max-width: none; height: auto; }
        /* the big golden name: a soft light passes over it */
        .bfm-letters { background-image: linear-gradient(105deg, #a87518 0%, #d9ab3c 22%, #c08a22 38%, #fff0b8 50%, #c08a22 62%, #d9ab3c 78%, #a87518 100%); background-size: 250% 100%; -webkit-background-clip: text; background-clip: text; color: transparent; animation: bfm-light 9s ease-in-out infinite; }
        @keyframes bfm-light { 0%, 25% { background-position: 100% 0; } 75%, 100% { background-position: 0% 0; } }
        @media (prefers-reduced-motion: reduce) { .bfm-link::after, .bfm-social::before { transition: none; } .bfm-letters { animation: none; } }
      `}</style>

      <span className="bfm-gold-bg absolute inset-x-0 top-0 h-px" aria-hidden="true" />

      {/* ── last words: centred, on every page ── */}
      <div className="border-b border-[#c99824]/50 bg-[#0b0b0b] px-5 py-12 text-center md:px-10 md:py-20">
        <h2 className="bds-d text-[min(8.3vw,2.25rem)] uppercase leading-[1.04] sm:text-5xl md:text-[min(5vw,3.75rem)] md:leading-none">
          <span className="block md:inline">Let’s Celebrate </span>
          <span className="bfm-gold-text inline-block">fashion together!</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm font-light leading-6 text-white/70 [text-wrap:balance] md:mt-6 md:text-base md:leading-7">
          Already, someone is working on the next collection. We would like to be there when it comes out.
        </p>
        <a href="/registration" className="bfm-gold-bg mt-6 inline-block rounded-full px-8 py-3.5 text-sm font-medium text-black transition hover:brightness-110 md:mt-8">
          Register now
        </a>
        <p className="mt-6 text-[13px] leading-6 text-[#f5d35e] [text-wrap:balance] md:mt-8 md:text-base">Bharat Designer Show – honouring Indian fashion and design.</p>
      </div>

      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        {/* ── brand, links, contact. On a phone: brand, phone numbers, then the links ── */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 py-10 md:grid-cols-3 md:gap-y-12 md:py-14 lg:grid-cols-[1.5fr_.9fr_.8fr_1.1fr_1.3fr] lg:gap-8 lg:py-16">
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <div className="flex items-center justify-between gap-5 lg:block">
              <a href="/" aria-label="Bharat Designer Show home" className="inline-block">
                <img src={logo} alt="Bharat Designer Show" className="h-16 object-contain md:h-24" loading="lazy" />
              </a>
              <div className="lg:hidden">
                <Social list={showSocials} of="Bharat Designer Show" />
              </div>
            </div>
            <p className="mt-4 max-w-xs text-sm font-light leading-6 text-white/70 md:mt-5 md:leading-7">Three seasons. One runway for emerging and established Indian designers.</p>
            <div className="mt-6 hidden lg:block">
              <Social list={showSocials} of="Bharat Designer Show" />
            </div>
          </div>

          {columns.map((c, i) => (
            <nav key={c.title} aria-label={c.title} className={`order-3 md:order-none ${i === 0 ? 'row-span-2 md:row-span-1' : ''}`}>
              <p className="text-[15px] font-medium text-[#f5d35e] md:text-base">{c.title}</p>
              <ul className="mt-3 space-y-1 text-sm md:mt-4 font-light text-white/80">
                {c.links.map((l) => (
                  <li key={l.name}>
                    <a href={l.href} className="inline-flex items-center gap-2 py-1">
                      <span className="bfm-link">{l.name}</span>
                      {l.soon ? <span className="bfm-gold-bg rounded-full px-2 py-0.5 text-[10px] font-medium text-black">Soon</span> : null}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="order-2 col-span-2 border-y border-[#c99824]/50 py-7 md:order-none md:col-span-3 md:border-0 md:py-0 lg:col-span-1">
            <p className="text-[15px] font-medium text-[#f5d35e] md:text-base">Get in touch</p>
            <ul className="mt-3 flex flex-wrap gap-x-7 gap-y-3 md:mt-5 lg:block lg:space-y-3">
              {PHONES.map((p) => (
                <li key={p.e164}>
                  <a href={`tel:+${p.e164}`} className="bfm-link text-base text-white md:text-lg">
                    {p.display}
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${emailAddress}`} className="bfm-link break-all text-sm font-light text-white/80">
                  {emailAddress}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* ── the organiser: the wide logo with its own links ── */}
        <div className="flex flex-col items-center gap-5 border-t border-[#c99824]/50 py-8 md:flex-row md:justify-between md:py-12">
          <div className="flex flex-col items-center gap-3 md:flex-row md:items-center md:gap-8">
            <p className="text-sm font-light text-white/70">Organised by</p>
            <a href={DREAMZ_SITE} target="_blank" rel="noopener noreferrer" aria-label="Dreamz Production House website" className="transition hover:brightness-110">
              {/* only the logo itself: the people on both sides of the file are left out */}
              <span className="bfm-dreamz relative block w-[210px] overflow-hidden md:w-[260px]">
                <img src={DREAMZ_LOGO} alt="Dreamz Production House" loading="lazy" />
              </span>
            </a>
          </div>
          <Social list={dreamzSocials} of="Dreamz Production House" />
        </div>
      </div>

      {/* ── the name in big letters, in gold ── */}
      <div className="border-t border-[#c99824]/50 px-3 py-5 md:py-8" aria-hidden="true">
        <p className="bfm-letters bds-d select-none text-center whitespace-nowrap text-[7.1vw] uppercase leading-none">
          Bharat Designer Show
        </p>
      </div>

      {/* ── bottom bar ── */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1400px] items-center gap-4 px-5 py-5 text-[11px] font-light leading-5 justify-between text-white/60 md:py-6 md:text-xs md:px-10">
          <p>© {new Date().getFullYear()} Bharat Designer Show. All rights reserved.</p>
          <button type="button" onClick={toTop} className="bfm-link shrink-0 text-xs text-[#f5d35e] md:text-sm">
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;