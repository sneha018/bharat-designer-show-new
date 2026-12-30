import React from 'react';

/* ═════ One golden button on every page. It opens a small card: WhatsApp, two phone numbers, email ═════
   Change the numbers and the email here. */
const WHATSAPP = '917248111136';
const WHATSAPP_TEXT = 'Hello! I would like to know more about Bharat Designer Show.';
const EMAIL = 'bharatdesigners26@gmail.com';

const icons = {
  WhatsApp: 'M12.012 2c-5.506 0-9.989 4.478-9.989 9.984 0 1.76.459 3.474 1.33 4.982l-1.413 5.161 5.283-1.386a9.948 9.948 0 004.789 1.228h.004c5.505 0 9.988-4.478 9.988-9.984 0-2.668-1.039-5.176-2.927-7.063a9.9 9.9 0 00-7.065-2.922zm5.666 14.195c-.24.674-1.398 1.285-1.936 1.341-.538.057-1.243.255-4.148-.912-3.486-1.401-5.719-4.945-5.892-5.176-.173-.231-1.412-1.88-1.412-3.585 0-1.705.892-2.544 1.21-2.891.317-.347.692-.433.923-.433.231 0 .462.002.663.012.212.01.498-.08.779.593.288.692.98 2.399 1.066 2.572.086.173.144.375.029.606-.115.231-.173.375-.346.577-.173.202-.365.423-.521.568-.173.161-.353.336-.152.682.202.346.897 1.48 1.926 2.397 1.322 1.179 2.438 1.545 2.784 1.718.346.173.548.144.75-.087.202-.231.865-1.01 1.096-1.357.231-.346.462-.288.779-.173.317.115 2.019.952 2.365 1.125.346.173.577.26.663.404.087.144.087.837-.153 1.511z',
  Call: 'M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z',
  Email: 'M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm8 7.8L4.300 7.200v2.300l7.700 5.300 7.700-5.300V7.200z',
};

const rows = [
  { icon: 'WhatsApp', title: 'WhatsApp', text: 'Chat with our team', href: `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(WHATSAPP_TEXT)}`, newTab: true },
  { icon: 'Call', title: '+91 72481 11136', text: 'Call us', href: 'tel:+917248111136' },
  { icon: 'Call', title: '+91 72481 11146', text: 'Second number', href: 'tel:+917248111146' },
  { icon: 'Email', title: 'Email', text: EMAIL, href: `mailto:${EMAIL}` },
];

function FloatingContact() {
  const box = React.useRef(null);
  const main = React.useRef(null);
  const [open, setOpen] = React.useState(false);
  const [small, setSmall] = React.useState(false); // the words fold away once the visitor scrolls
  const [away, setAway] = React.useState(false); // the footer has the same details, so the button leaves

  React.useEffect(() => {
    let raf = 0;
    const run = () => {
      raf = 0;
      const y = window.scrollY;
      const footer = document.querySelector('footer');
      const gone = !!footer && y > 0 && footer.getBoundingClientRect().top < window.innerHeight * 0.6;
      setSmall(y > 200);
      setAway(gone);
      if (gone) setOpen(false);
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
  }, []);

  /* a click outside, or Esc, closes the card */
  React.useEffect(() => {
    if (!open) return undefined;
    const outside = (e) => {
      if (!box.current?.contains(e.target)) setOpen(false);
    };
    const key = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        main.current?.focus();
      }
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', key);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', key);
    };
  }, [open]);

  return (
    <div ref={box} className={`bct ${open ? 'is-open' : ''} ${small ? 'is-small' : ''} ${away ? 'is-away' : ''}`}>
      <style>{`
        .bct { position: fixed; right: 16px; bottom: 16px; z-index: 40; transition: transform .6s cubic-bezier(.16,1,.3,1), opacity .4s, visibility .4s; }
        .bct.is-away { transform: translateY(90px); opacity: 0; visibility: hidden; }

        /* the button */
        .bct-main { position: relative; display: flex; align-items: center; justify-content: center; margin-left: auto; height: 54px; min-width: 54px; padding: 0 16px; border: 0; border-radius: 27px; cursor: pointer; color: #000;
          background: linear-gradient(115deg, #a8741a 0%, #f3d568 50%, #c08c20 100%); box-shadow: 0 8px 26px rgba(0,0,0,.45); transition: filter .3s; }
        .bct-main:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
        .bct-sign { position: relative; flex: none; width: 22px; height: 22px; }
        .bct-sign svg { position: absolute; inset: 0; width: 100%; height: 100%; transition: transform .5s cubic-bezier(.16,1,.3,1), opacity .25s; }
        .bct-x { opacity: 0; transform: rotate(-90deg) scale(.5); }
        .is-open .bct-x { opacity: 1; transform: none; }
        .is-open .bct-chat { opacity: 0; transform: rotate(90deg) scale(.5); }
        .bct-word { overflow: hidden; white-space: nowrap; font-size: 15px; font-weight: 600; max-width: 110px; padding-left: 10px; transition: max-width .6s cubic-bezier(.16,1,.3,1), padding .6s cubic-bezier(.16,1,.3,1), opacity .3s; }
        .is-small .bct-word, .is-open .bct-word { max-width: 0; padding-left: 0; opacity: 0; }

        /* the card */
        .bct-card { position: absolute; right: 0; bottom: 68px; width: min(310px, calc(100vw - 32px)); max-height: calc(100svh - 110px); overflow: auto; background: #0b0b0b; color: #fff; border: 1px solid rgba(201,152,36,.7); box-shadow: 0 24px 60px rgba(0,0,0,.6);
          clip-path: inset(100% 0 0 0); visibility: hidden; transition: clip-path .55s cubic-bezier(.77,0,.18,1), visibility 0s .55s; }
        .is-open .bct-card { clip-path: inset(0 0 0 0); visibility: visible; transition: clip-path .55s cubic-bezier(.77,0,.18,1), visibility 0s; }
        .bct-head { margin: 0; padding: 20px 20px 16px; font-size: 24px; line-height: 1; text-transform: uppercase; }
        .bct-head span { background-image: linear-gradient(115deg, #b07c1c 0%, #f3d568 48%, #c59320 100%); -webkit-background-clip: text; background-clip: text; color: transparent; }
        .bct-row { position: relative; display: flex; align-items: center; gap: 14px; padding: 13px 20px; border-top: 1px solid rgba(201,152,36,.4); color: #fff; text-decoration: none; overflow: hidden; }
        .bct-row:focus-visible { outline: 2px solid #f3d568; outline-offset: -3px; }
        .bct-row::before { content: ''; position: absolute; inset: 0; background: linear-gradient(115deg, #b98320 0%, #f3d568 50%, #c99824 100%); transform: scaleX(0); transform-origin: left; transition: transform .45s cubic-bezier(.77,0,.18,1); }
        .bct-row > * { position: relative; transition: color .3s; }
        .bct-row svg { flex: none; width: 21px; height: 21px; fill: #f3d568; transition: fill .3s; }
        .bct-row b { display: block; font-size: 15px; font-weight: 500; line-height: 1.3; }
        .bct-row small { display: block; margin-top: 2px; font-size: 13px; font-weight: 300; line-height: 1.35; color: rgba(255,255,255,.65); overflow-wrap: anywhere; transition: color .3s; }
        @media (min-width: 768px) {
          .bct { right: 26px; bottom: 26px; }
          .bct-main { height: 58px; min-width: 58px; border-radius: 29px; padding: 0 18px; }
          .bct-card { bottom: 74px; }
        }
        @media (hover: hover) {
          .bct-main:hover { filter: brightness(1.1); }
          .bct-row:hover, .bct-row:hover small { color: #000; }
          .bct-row:hover::before { transform: none; }
          .bct-row:hover svg { fill: #000; }
        }
        @media (prefers-reduced-motion: reduce) { .bct, .bct *, .bct-row::before { transition: none !important; } }
        @media print { .bct { display: none; } }
      `}</style>

      <div id="bct-card" className="bct-card" aria-hidden={!open}>
        <p className="bct-head bds-d">
          Talk <span>to us</span>
        </p>
        {rows.map((r) => (
          <a key={r.title} href={r.href} target={r.newTab ? '_blank' : undefined} rel={r.newTab ? 'noopener noreferrer' : undefined} className="bct-row" onClick={() => setOpen(false)}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={icons[r.icon]} />
            </svg>
            <span>
              <b>{r.title}</b>
              <small>{r.text}</small>
            </span>
          </a>
        ))}
      </div>

      <button ref={main} type="button" className="bct-main" aria-expanded={open} aria-controls="bct-card" aria-label={open ? 'Close contact options' : 'Talk to us'} onClick={() => setOpen((v) => !v)}>
        <span className="bct-sign" aria-hidden="true">
          <svg className="bct-chat" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.55L3 21l1.95-5.6A8.5 8.5 0 1 1 21 11.5z" />
            <path d="M8.500 11.5h.01M12.500 11.5h.01M16.500 11.5h.01" />
          </svg>
          <svg className="bct-x" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2.2" strokeLinecap="round">
            <path d="M5 5l14 14M19 5L5 19" />
          </svg>
        </span>
        <span className="bct-word" aria-hidden="true">Talk to us</span>
      </button>
    </div>
  );
}

export default FloatingContact;