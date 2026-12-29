import React from 'react';
import logo from '../assets/images/bharat-logo png.png';
import dreamzLogo from '../assets/images/dreamz_logo.jpg';

const PHONES = [
  { display: '+91 72481 11136', e164: '917248111136' },
  { display: '+91 72481 11146', e164: '917248111146' },
];
const emailAddress = 'bharatdesigners26@gmail.com'; // Replace with your real email
const FACEBOOK = ''; // add your Facebook page link to show the icon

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

const socials = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/bharat_designer_show/',
    icon: (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: 'WhatsApp',
    href: `https://wa.me/${PHONES[0].e164}`,
    icon: (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-current" aria-hidden="true">
        <path d="M12.012 2c-5.506 0-9.989 4.478-9.989 9.984 0 1.76.459 3.474 1.33 4.982l-1.413 5.161 5.283-1.386a9.948 9.948 0 004.789 1.228h.004c5.505 0 9.988-4.478 9.988-9.984 0-2.668-1.039-5.176-2.927-7.063a9.9 9.9 0 00-7.065-2.922zm5.666 14.195c-.24.674-1.398 1.285-1.936 1.341-.538.057-1.243.255-4.148-.912-3.486-1.401-5.719-4.945-5.892-5.176-.173-.231-1.412-1.88-1.412-3.585 0-1.705.892-2.544 1.21-2.891.317-.347.692-.433.923-.433.231 0 .462.002.663.012.212.01.498-.08.779.593.288.692.98 2.399 1.066 2.572.086.173.144.375.029.606-.115.231-.173.375-.346.577-.173.202-.365.423-.521.568-.173.161-.353.336-.152.682.202.346.897 1.48 1.926 2.397 1.322 1.179 2.438 1.545 2.784 1.718.346.173.548.144.75-.087.202-.231.865-1.01 1.096-1.357.231-.346.462-.288.779-.173.317.115 2.019.952 2.365 1.125.346.173.577.26.663.404.087.144.087.837-.153 1.511z" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: FACEBOOK,
    icon: (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-current" aria-hidden="true">
        <path d="M13.5 21v-7.5H16l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z" />
      </svg>
    ),
  },
].filter((s) => s.href);

function Footer() {
  const toTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <footer className="bfm relative bg-black text-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Manrope:wght@400;500;600;700&display=swap');
        .bfm { font-family: "Manrope", Arial, sans-serif; }
        .bfm-d { font-family: "Cormorant Garamond", Georgia, serif; }
        .bfm-gold-bg { background-image: linear-gradient(115deg, #6e470b 0%, #9e6b14 22%, #f5d35e 48%, #c99824 72%, #7d520d 100%); }
        .bfm-gold-text { background-image: linear-gradient(115deg, #9c6a13 0%, #f7dc72 48%, #c59320 100%); -webkit-background-clip: text; background-clip: text; color: transparent; }
        .bfm-link { position: relative; transition: color .3s; }
        .bfm-link::after { content: ''; position: absolute; left: 0; bottom: -3px; height: 1px; width: 100%; background: #f5d35e; transform: scaleX(0); transform-origin: right; transition: transform .4s cubic-bezier(.16,1,.3,1); }
        .bfm-link:hover, .bfm-link:focus-visible { color: #f5d35e; }
        .bfm-link:hover::after, .bfm-link:focus-visible::after { transform: scaleX(1); transform-origin: left; }
        @media (prefers-reduced-motion: reduce) { .bfm-link::after { transition: none; } }
      `}</style>

      <span className="bfm-gold-bg absolute inset-x-0 top-0 h-px opacity-70" aria-hidden="true" />

      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        {/* ── top: next season + register ── */}
        <div className="flex flex-col gap-6 border-b border-white/10 py-12 md:flex-row md:items-center md:justify-between md:py-16">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#f5d35e]">Next season</p>
            <h2 className="bfm-d mt-3 text-4xl font-medium leading-tight md:text-6xl">
              Season 04 · <span className="bfm-gold-text whitespace-nowrap italic">New Delhi, April</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="/registration" className="bfm-gold-bg rounded-full px-7 py-3.5 text-sm font-bold text-black transition hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-10px_rgba(245,211,94,.6)]">
              Register now
            </a>
            <a href="/contact" className="rounded-full border border-white/25 px-7 py-3.5 text-sm font-bold transition hover:border-[#f5d35e] hover:text-[#f5d35e]">
              Contact us
            </a>
          </div>
        </div>

        {/* ── middle: brand, links, contact ── */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 py-14 md:grid-cols-3 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr_1.3fr] lg:gap-8">
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <a href="/" aria-label="Bharat Designer Show home">
              <img src={logo} alt="Bharat Designer Show" className="h-20 object-contain" loading="lazy" />
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">Three seasons. One runway for emerging and established Indian designers.</p>
            <div className="mt-6 flex gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  title={s.name}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition hover:border-[#f5d35e] hover:bg-[#f5d35e] hover:text-black"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {columns.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-white/40">{c.title}</p>
              <ul className="mt-5 space-y-3 text-[15px] text-white/80">
                {c.links.map((l) => (
                  <li key={l.name}>
                    <a href={l.href} className="bfm-link inline-flex items-center gap-2">
                      {l.name}
                      {l.soon ? <span className="rounded-full bg-[#f5d35e]/15 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#f5d35e]">Soon</span> : null}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-white/40">Get in touch</p>
            <ul className="mt-5 space-y-3 text-[15px]">
              {PHONES.map((p) => (
                <li key={p.e164}>
                  <a href={`tel:+${p.e164}`} className="bfm-link font-semibold text-white">
                    {p.display}
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${emailAddress}`} className="bfm-link break-all text-white/80">
                  {emailAddress}
                </a>
              </li>
            </ul>

            <a
              href="https://www.dreamzproductionhouse.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 flex items-center gap-3 rounded-2xl border border-white/10 p-3 transition hover:border-[#f5d35e]/50"
            >
              <img src={dreamzLogo} alt="Dreamz Production House" className="h-11 w-11 rounded-full object-contain" loading="lazy" />
              <span className="text-xs leading-snug text-white/50">
                Organised by
                <span className="block text-sm font-semibold text-white transition group-hover:text-[#f5d35e]">Dreamz Production House ↗</span>
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* ── big wordmark ── */}
      <div className="overflow-hidden border-t border-white/10" aria-hidden="true">
        <p className="bfm-d bfm-gold-text select-none whitespace-nowrap py-4 text-center text-[7.6vw] font-semibold uppercase leading-none tracking-tight opacity-90 2xl:text-[7.5rem]">
          Bharat Designer Show
        </p>
      </div>

      {/* ── bottom bar ── */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-3 px-5 py-6 text-xs text-white/45 md:flex-row md:items-center md:justify-between md:px-10">
          <p>© {new Date().getFullYear()} Bharat Designer Show. All rights reserved.</p>
          <p>
            Organised by <span className="text-white/75">Dreamz Production House</span>
          </p>
          <button type="button" onClick={toTop} className="bfm-link self-start font-semibold uppercase tracking-[0.2em] text-white/70 md:self-auto">
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;