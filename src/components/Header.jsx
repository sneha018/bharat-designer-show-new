import React, { useState, useEffect, useRef, useCallback } from 'react';
import logo from '../assets/images/bharat-logo.png';

const FEATURE_IMG = '/hero/r2.jpeg';
const FACEBOOK = ''; // add the real Facebook page link to show the icon

const menuLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  {
    name: 'Season',
    isDropdown: true,
    subLinks: [
      { name: 'Season 1', href: '/season1' },
      { name: 'Season 2', href: '/season2' },
      { name: 'Season 3', href: '/season3' },
      { name: 'Season 4', href: '/registration', note: 'New Delhi · Soon' },
    ],
  },
  {
    name: 'Talent',
    isDropdown: true,
    subLinks: [
      { name: 'Models', href: '/models' },
      { name: 'Show Directors', href: '/show-directors' },
      { name: 'Hair and Makeup', href: '/hair-and-makeup' },
      { name: 'Model Manager', href: '/model-manager' },
      { name: 'Backstage Managers', href: '/backstage-managers' },
      { name: 'Stylists', href: '/stylists' },
    ],
  },
  { name: 'Schedule', href: '/schedule' },
  { name: 'Designers', href: '/designers' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Sponsors', href: '/sponsors' },
  { name: 'Registration', href: '/registration' },
  { name: 'Contact', href: '/contact' },
];

const socials = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/bharat_designer_show/',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: 'WhatsApp',
    href: 'https://wa.me/917248111136',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M12.012 2c-5.506 0-9.989 4.478-9.989 9.984 0 1.76.459 3.474 1.33 4.982l-1.413 5.161 5.283-1.386a9.948 9.948 0 004.789 1.228h.004c5.505 0 9.988-4.478 9.988-9.984 0-2.668-1.039-5.176-2.927-7.063a9.9 9.9 0 00-7.065-2.922zm5.666 14.195c-.24.674-1.398 1.285-1.936 1.341-.538.057-1.243.255-4.148-.912-3.486-1.401-5.719-4.945-5.892-5.176-.173-.231-1.412-1.88-1.412-3.585 0-1.705.892-2.544 1.21-2.891.317-.347.692-.433.923-.433.231 0 .462.002.663.012.212.01.498-.08.779.593.288.692.98 2.399 1.066 2.572.086.173.144.375.029.606-.115.231-.173.375-.346.577-.173.202-.365.423-.521.568-.173.161-.353.336-.152.682.202.346.897 1.48 1.926 2.397 1.322 1.179 2.438 1.545 2.784 1.718.346.173.548.144.75-.087.202-.231.865-1.01 1.096-1.357.231-.346.462-.288.779-.173.317.115 2.019.952 2.365 1.125.346.173.577.26.663.404.087.144.087.837-.153 1.511z" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: FACEBOOK,
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
      </svg>
    ),
  },
].filter((s) => s.href);

function Socials({ tab }) {
  return (
    <div className="flex items-center gap-3">
      {socials.map((s) => (
        <a
          key={s.name}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          title={s.name}
          aria-label={s.name}
          tabIndex={tab}
          className="bds-gold-border flex h-10 w-10 items-center justify-center rounded-full border text-[#f5d35e] transition duration-300 hover:-translate-y-0.5 hover:bg-[#c99824] hover:text-black"
        >
          {s.icon}
        </a>
      ))}
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [openKey, setOpenKey] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const path = typeof window !== 'undefined' ? window.location.pathname : '';
  const btnRef = useRef(null);
  const menuRef = useRef(null);

  const close = useCallback(() => {
    setOpen(false);
    setOpenKey(null);
  }, []);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    /* open the section you are in (e.g. Talent on /models) */
    const here = menuLinks.find((l) => l.isDropdown && l.subLinks.some((s) => s.href === path && !s.note));
    if (here) setOpenKey(here.name);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const t = setTimeout(() => menuRef.current?.querySelector('a, button')?.focus({ preventScroll: true }), 650);
    const onKey = (e) => {
      if (e.key === 'Escape') {
        close();
        btnRef.current?.focus();
      }
      if (e.key === 'Tab' && menuRef.current) {
        const f = [btnRef.current, ...Array.from(menuRef.current.querySelectorAll('a, button')).filter((el) => el.offsetParent !== null && el.tabIndex !== -1)];
        const i = f.indexOf(document.activeElement);
        e.preventDefault();
        f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length]?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, close, path]);

  const tab = open ? 0 : -1;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Manrope:wght@400;500;600&display=swap');
        .bds-hd-d { font-family: "Cormorant Garamond", Georgia, serif; }
        .bds-hd-b { font-family: "Manrope", Arial, sans-serif; }
        .bds-gold-bg { background-image: linear-gradient(115deg, #6e470b 0%, #9e6b14 22%, #f5d35e 48%, #c99824 72%, #7d520d 100%); }
        .bds-gold-text { background-image: linear-gradient(115deg, #9c6a13 0%, #f7dc72 48%, #c59320 100%); -webkit-background-clip: text; background-clip: text; color: transparent; }
        .bds-gold-border { border-color: rgba(217, 167, 56, 0.5); }

        /* top bar */
        .hsx-bar { transition: background-color .45s, border-color .45s; }
        .hsx-bar.is-glass { background-color: rgba(8,7,5,.78); border-color: rgba(212,175,55,.18); -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px); }
        .hsx-logo { transition: height .45s cubic-bezier(.16,1,.3,1); }
        .hsx-reg { background-image: linear-gradient(100deg, transparent 30%, rgba(255,255,255,.6) 50%, transparent 70%), linear-gradient(115deg, #6e470b 0%, #9e6b14 22%, #f5d35e 48%, #c99824 72%, #7d520d 100%);
          background-size: 250% 100%, 100% 100%; background-repeat: no-repeat; background-position: 200% 0, 0 0; transition: background-position .9s ease, transform .35s; }
        .hsx-reg:hover { background-position: -60% 0, 0 0; transform: translateY(-1px); }
        .hsx-line { transition: transform .45s cubic-bezier(.77,0,.18,1), width .45s cubic-bezier(.77,0,.18,1), top .45s cubic-bezier(.77,0,.18,1); }

        /* menu: drops from the top */
        .hsx-menu { clip-path: inset(0 0 100% 0); transition: clip-path .85s cubic-bezier(.77,0,.18,1), visibility 0s linear .85s; }
        .hsx-menu.is-open { clip-path: inset(0 0 0 0); transition: clip-path .85s cubic-bezier(.77,0,.18,1), visibility 0s; }
        .hsx-in { opacity: 0; transform: translateY(26px); transition: opacity .6s ease, transform .9s cubic-bezier(.16,1,.3,1); }
        .hsx-menu.is-open .hsx-in { opacity: 1; transform: none; }

        /* rows: a gold line sweeps the border, the name slides, an arrow shows */
        /* the ten rows share the screen height, so Contact always shows; they tighten a little while a list is open */
        .hsx-list { --row: clamp(42px, calc((100svh - 190px) / 10), 64px); }
        .hsx-list.has-open { --row: clamp(42px, calc((100svh - 290px) / 10), 64px); }
        .hsx-row { position: relative; height: var(--row); transition: height .5s cubic-bezier(.16,1,.3,1); }
        .hsx-list .hsx-name { font-size: clamp(1.4rem, calc(var(--row) * .5), 1.9rem); }
        @media (min-width: 1024px) {
          .hsx-list { --row: clamp(42px, calc((100svh - 142px) / 10), 68px); }
          .hsx-list.has-open { --row: clamp(42px, calc((100svh - 268px) / 10), 68px); }
        }
        .hsx-row::after { content: ''; position: absolute; left: 0; right: 0; bottom: -1px; height: 1px; background: linear-gradient(90deg, #f5d35e, rgba(245,211,94,0)); transform: scaleX(0); transform-origin: left; transition: transform .6s cubic-bezier(.16,1,.3,1); }
        .hsx-row:hover::after, .hsx-row:focus-visible::after, .hsx-row[aria-expanded='true']::after { transform: scaleX(1); }
        .hsx-name { transition: transform .5s cubic-bezier(.16,1,.3,1), letter-spacing .5s cubic-bezier(.16,1,.3,1), color .3s; }
        .hsx-row:hover .hsx-name, .hsx-row:focus-visible .hsx-name { transform: translateX(10px); letter-spacing: .12em; color: #f5d35e; }
        .hsx-num { transition: transform .5s cubic-bezier(.16,1,.3,1), opacity .3s; }
        .hsx-row:hover .hsx-num { transform: translateY(-4px); }
        .hsx-go { opacity: 0; transform: translateX(-10px); transition: opacity .35s, transform .5s cubic-bezier(.16,1,.3,1); }
        .hsx-row:hover .hsx-go, .hsx-row:focus-visible .hsx-go { opacity: 1; transform: none; }
        .hsx-list:hover .hsx-row:not(:hover) .hsx-name { opacity: .45; }
        .hsx-name { transition-property: transform, letter-spacing, color, opacity; }

        /* plus turns into a cross */
        .hsx-plus { transition: transform .5s cubic-bezier(.16,1,.3,1), background-color .3s, color .3s; }
        .hsx-row[aria-expanded='true'] .hsx-plus { transform: rotate(45deg); background: #f5d35e; color: #000; border-color: #f5d35e; }

        /* dropdown slides open smoothly */
        .hsx-acc { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .6s cubic-bezier(.16,1,.3,1); }
        .hsx-acc.on { grid-template-rows: 1fr; }
        .hsx-acc > div { overflow: hidden; }
        .hsx-sub { opacity: 0; transform: translateY(-8px); transition: opacity .35s ease, transform .5s cubic-bezier(.16,1,.3,1), color .3s; }
        .hsx-acc.on .hsx-sub { opacity: 1; transform: none; }
        .hsx-sub .tick { width: 0; transition: width .4s cubic-bezier(.16,1,.3,1); }
        .hsx-sub:hover .tick, .hsx-sub:focus-visible .tick, .hsx-sub[aria-current='page'] .tick { width: 14px; }

        /* feature panel: arch photo with a slow zoom and a spinning seal */
        @keyframes hsx-ken { from { transform: scale(1.12); } to { transform: scale(1); } }
        .hsx-menu.is-open .hsx-photo { animation: hsx-ken 7s cubic-bezier(.16,1,.3,1) both; }
        @keyframes hsx-spin { to { transform: rotate(360deg); } }
        .hsx-seal svg { animation: hsx-spin 18s linear infinite; }
        @keyframes hsx-pulse { 0%,100% { opacity: .5; } 50% { opacity: 1; } }

        @media (prefers-reduced-motion: reduce) {
          .hsx-menu, .hsx-in, .hsx-row, .hsx-row::after, .hsx-name, .hsx-go, .hsx-acc, .hsx-sub, .hsx-plus, .hsx-line { transition: none !important; }
          .hsx-photo, .hsx-seal svg { animation: none !important; }
        }
      `}</style>

      {/* ═════ TOP BAR ═════ */}
      <header className={`bds-hd-b hsx-bar fixed left-0 top-0 z-[60] w-full border-b border-transparent ${scrolled && !open ? 'is-glass' : ''}`}>
        <nav className="mx-auto flex max-w-[1600px] items-center justify-between px-4 py-2 md:px-8 md:py-3" aria-label="Main">
          <a href="/" onClick={close} aria-label="Bharat Designer Show home">
            <img src={logo} alt="Bharat Designer Show" className={`hsx-logo object-contain ${scrolled && !open ? 'h-12 md:h-14' : 'h-14 md:h-20'}`} />
          </a>

          <div className="flex items-center gap-3 md:gap-5">
            <a href="/registration" onClick={close} className="hsx-reg rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider text-black md:px-5 md:py-2.5">
              Register
            </a>

            <button
              ref={btnRef}
              type="button"
              onClick={() => (open ? close() : setOpen(true))}
              aria-expanded={open}
              aria-controls="bds-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="group flex items-center gap-3 rounded-full p-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f5d35e]"
            >
              <span className="hidden text-[11px] font-semibold uppercase tracking-[0.3em] text-white/80 transition-colors group-hover:text-[#f5d35e] md:inline">{open ? 'Close' : 'Menu'}</span>
              <span className="relative block h-5 w-7">
                <span className={`hsx-line bds-gold-bg absolute left-0 h-[1.5px] w-7 ${open ? 'top-[9px] rotate-45' : 'top-[4px]'}`} />
                <span className={`hsx-line bds-gold-bg absolute right-0 h-[1.5px] ${open ? 'top-[9px] w-7 -rotate-45' : 'top-[14px] w-5 group-hover:w-7'}`} />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* ═════ FULL-SCREEN MENU ═════ */}
      <div
        id="bds-menu"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!open}
        className={`hsx-menu bds-hd-b fixed inset-0 z-[55] bg-black text-white ${open ? 'is-open visible' : 'invisible'}`}
      >
        {/* soft gold glow */}
        <span className="pointer-events-none absolute -left-40 top-1/2 h-[32rem] w-[32rem] rounded-full bg-[#c99824]/[0.09] blur-[120px]" aria-hidden="true" />
        <span className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-[#c99824]/[0.07] blur-[100px]" aria-hidden="true" />

        <div className="relative mx-auto grid h-full max-w-7xl gap-10 px-5 pb-6 pt-[88px] md:px-10 md:pt-28 lg:grid-cols-[1.1fr_.9fr] lg:gap-16">
          {/* Links */}
          <div className="flex min-h-0 flex-col">
            <div className="min-h-0 flex-1 overflow-y-auto pr-2" style={{ scrollbarWidth: 'none' }}>
              <ul className={`hsx-list ${openKey ? 'has-open' : ''}`}>
                {menuLinks.map((link, i) => {
                  const active = !link.isDropdown && link.href === path;
                  const childActive = link.isDropdown && link.subLinks.some((s) => s.href === path && !s.note);
                  const expanded = openKey === link.name;
                  const row = 'hsx-row group flex w-full items-center gap-4 border-b border-white/10 text-left outline-none';
                  const label = (
                    <>
                      <span className="hsx-num bds-gold-text w-6 shrink-0 text-[11px] font-medium tracking-widest">{String(i + 1).padStart(2, '0')}</span>
                      <span
                        className={`hsx-name bds-hd-d font-medium uppercase leading-none tracking-[0.08em] ${
                          active || expanded || childActive ? 'bds-gold-text italic' : 'text-white/90'
                        }`}
                      >
                        {link.name}
                      </span>
                      {active ? <span className="h-1.5 w-1.5 rounded-full bg-[#f5d35e]" aria-label="current page" /> : null}
                    </>
                  );

                  return (
                    <li key={link.name} className="hsx-in" style={{ transitionDelay: open ? `${280 + i * 45}ms` : '0ms' }}>
                      {link.isDropdown ? (
                        <>
                          <button type="button" tabIndex={tab} aria-expanded={expanded} aria-controls={`hsx-sub-${i}`} onClick={() => setOpenKey(expanded ? null : link.name)} className={row}>
                            {label}
                            <span className="ml-auto flex items-center gap-3">
                              <span className="hidden text-[10px] tracking-[0.2em] text-white/35 sm:inline">{link.subLinks.length}</span>
                              <span className="hsx-plus bds-gold-border flex h-8 w-8 items-center justify-center rounded-full border text-lg leading-none text-[#f5d35e]">+</span>
                            </span>
                          </button>
                          <div id={`hsx-sub-${i}`} className={`hsx-acc ${expanded ? 'on' : ''}`}>
                            <div>
                              <ul className="grid gap-x-6 gap-y-3 pb-4 pl-10 pt-4 sm:grid-cols-2">
                                {link.subLinks.map((sub, si) => {
                                  const subActive = sub.href === path && !sub.note;
                                  return (
                                    <li key={sub.name}>
                                      <a
                                        href={sub.href}
                                        onClick={close}
                                        tabIndex={open && expanded ? 0 : -1}
                                        aria-current={subActive ? 'page' : undefined}
                                        className={`hsx-sub inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] ${
                                          subActive ? 'bds-gold-text font-semibold' : sub.note ? 'text-[#f5d35e]' : 'text-white/75 hover:text-[#f5d35e]'
                                        }`}
                                        style={{ transitionDelay: expanded ? `${100 + si * 45}ms` : '0ms' }}
                                      >
                                        <span className="tick bds-gold-bg h-px" aria-hidden="true" />
                                        {sub.name}
                                        {sub.note ? (
                                          <span className="rounded-full border border-dashed border-[#d4af37]/70 px-2 py-0.5 text-[8px] tracking-[0.2em]" style={{ animation: 'hsx-pulse 1.6s infinite' }}>
                                            {sub.note}
                                          </span>
                                        ) : null}
                                      </a>
                                    </li>
                                  );
                                })}
                              </ul>
                            </div>
                          </div>
                        </>
                      ) : (
                        <a href={link.href} onClick={close} tabIndex={tab} aria-current={active ? 'page' : undefined} className={row}>
                          {label}
                          <span className="hsx-go ml-auto text-lg text-[#f5d35e]" aria-hidden="true">
                            →
                          </span>
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="hsx-in mt-4 flex items-center justify-between border-t border-white/10 pt-4 lg:hidden" style={{ transitionDelay: open ? '800ms' : '0ms' }}>
              <span className="text-xs font-normal uppercase tracking-[0.25em] text-white/50">Follow us</span>
              <Socials tab={tab} />
            </div>
          </div>

          {/* Feature panel (large screens) */}
          <aside className="hsx-in hidden min-h-0 flex-col justify-between lg:flex" style={{ transitionDelay: open ? '450ms' : '0ms' }}>
            <div className="relative h-[62%]">
              <div className="bds-gold-border relative h-full overflow-hidden rounded-t-full border-x border-t">
                <img src={FEATURE_IMG} alt="Bharat Designer Show runway" className="hsx-photo h-full w-full object-cover object-[52%_40%]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent via-25% to-transparent" />
              </div>
              {/* spinning seal */}
              <a href="/registration" onClick={close} tabIndex={tab} aria-label="Season 04 in New Delhi, register" className="hsx-seal group absolute -bottom-10 -left-8 flex h-28 w-28 items-center justify-center rounded-full bg-black">
                <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
                  <defs>
                    <path id="hsx-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
                  </defs>
                  <text fontSize="9" fontWeight="600" textLength="236" lengthAdjust="spacing" fill="#f5d35e">
                    <textPath href="#hsx-circle">SEASON 04 · NEW DELHI · APRIL ·</textPath>
                  </text>
                </svg>
                <span className="bds-gold-bg flex h-11 w-11 items-center justify-center rounded-full text-black transition-transform duration-500 group-hover:rotate-45" aria-hidden="true">
                  ↗
                </span>
              </a>
            </div>
            <div>
              <p className="bds-hd-d text-4xl font-medium uppercase leading-tight tracking-wide">
                Take your place <span className="bds-gold-text italic">in the story.</span>
              </p>
              <div className="mt-5 flex items-center justify-between gap-4">
                <a href="/registration" onClick={close} tabIndex={tab} className="hsx-reg rounded-full px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-black">
                  Register now →
                </a>
                <Socials tab={tab} />
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}

export default Header;