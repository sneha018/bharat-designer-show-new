import React from 'react';
import Meta from '../components/Meta.jsx';

/* ═══════════════════════════════ DETAILS ═══════════════════════════════ */

const PHONES = [
  { label: 'Call / WhatsApp', display: '+91 72481 11136', e164: '917248111136' },
  { label: 'Alternate', display: '+91 72481 11146', e164: '917248111146' },
];
const WHATSAPP_TO = PHONES[0].e164; // the form opens a WhatsApp chat to this number

/* The two offices. Each one shows on the page with its own map. */
const MUMBAI_ADDRESS = '129, Bungalow Road, Aram Nagar Part 1, Versova, Andheri West, Mumbai 400061';
const DELHI_ADDRESS = 'C-79 Basement, Shivalik Colony, Malviya Nagar, New Delhi 110017';

const OFFICES = [
  { label: 'Head office, Mumbai', address: MUMBAI_ADDRESS },
  { label: 'Delhi office', address: DELHI_ADDRESS },
]
  .filter((o) => o.address.trim())
  .map((o) => {
    const q = encodeURIComponent(`Dreamz Production House, ${o.address}`);
    return {
      ...o,
      embed: `https://www.google.com/maps?q=${q}&z=17&output=embed`,
      link: `https://www.google.com/maps/search/?api=1&query=${q}`,
    };
  });

const IG = 'https://www.instagram.com/bharat_designer_show/';
const DREAMZ_IG = 'https://www.instagram.com/dreamzproductionhouse_/';

/* photos from public/hero (same folder as the home page) */
const SLIDES = ['/hero/saa5.JPG', '/hero/s32.JPG', '/hero/sa2.JPG', '/hero/s35.JPG', '/hero/230A1374.jpg'].map((p) => encodeURI(p));

/* the photo at the top of the page */
const HERO_PHOTO = '/film/film5.JPG';

const ROLES = ['Designer', 'Model', 'Brand / Sponsor', 'Media / Press', 'Guest / Other'];
const ROLE_FROM_QUERY = { designer: 0, model: 1, sponsor: 2, media: 3, guest: 4 };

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
      { threshold: 0.12 }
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

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true">
      <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.100.4 2.300.6 3.600.6.600 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.600 21 3 13.400 3 4c0-.6.4-1 1-1h3.500c.6 0 1 .4 1 1 0 1.300.2 2.500.6 3.600.1.300 0 .7-.2 1z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.600 15.100L2 22l5-1.300A10 10 0 1 0 12 2zm0 18.200a8.200 8.200 0 0 1-4.200-1.200l-.3-.2-3 .8.8-2.900-.2-.3A8.200 8.200 0 1 1 12 20.200zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.1-.2.3-.6.800-.8 1-.1.200-.3.200-.5.1a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.3-.4.700-1.300.1-.2 0-.3 0-.4l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.100-.7.300-.2.300-.9.900-.9 2.100s.9 2.400 1 2.600c.1.200 1.800 2.700 4.300 3.800 1.600.7 2.200.7 3 .6.500-.1 1.500-.6 1.700-1.200.2-.6.2-1.100.1-1.200-.1-.1-.2-.2-.4-.3z" />
    </svg>
  );
}

function Field({ n, id, label, error, children, className = '' }) {
  return (
    <div className={`bds-field relative ${className}`}>
      <span className="bds-n absolute -left-1 top-1 text-[10px] font-bold tracking-[0.2em] text-[#f5d35e]/70">{n}</span>
      <div className="relative pl-8">
        {children}
        <label htmlFor={id} className="bds-label">
          {label}
        </label>
        <span className="bds-line" aria-hidden="true" />
      </div>
      {error ? (
        <p id={`${id}-err`} className="mt-1.5 pl-8 text-xs text-red-400">
          {error}
        </p>
      ) : null}
    </div>
  );
}

/* ═══════════════════════════════ PAGE ═══════════════════════════════ */

function ContactPage() {
  const reduced = useReducedMotion();
  useReveal();

  const [slide, setSlide] = React.useState(0);
  React.useEffect(() => {
    if (reduced) return undefined;
    const id = setInterval(() => setSlide((v) => (v + 1) % SLIDES.length), 4000);
    return () => clearInterval(id);
  }, [reduced]);

  const initialRole = React.useMemo(() => {
    if (typeof window === 'undefined') return 0;
    const q = new URLSearchParams(window.location.search).get('role');
    return q in ROLE_FROM_QUERY ? ROLE_FROM_QUERY[q] : 0;
  }, []);

  const empty = { name: '', phone: '', email: '', city: '', link: '', message: '' };
  const [role, setRole] = React.useState(initialRole);
  const [form, setForm] = React.useState(empty);
  const [errors, setErrors] = React.useState({});
  const [status, setStatus] = React.useState('idle'); // idle | sent
  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
  };

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = 'Please enter your name.';
    const d = form.phone.replace(/\D/g, '');
    if (d.length < 10 || d.length > 13) e.phone = 'Please enter a valid phone number.';
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = 'That email does not look right.';
    if (!form.city.trim()) e.city = 'Which city are you in?';
    return e;
  };

  const onSubmit = (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) {
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    const text = [
      'Hello Bharat Designer Show,',
      '',
      `I am a: ${ROLES[role]}`,
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      form.email.trim() ? `Email: ${form.email.trim()}` : null,
      `City: ${form.city.trim()}`,
      form.link.trim() ? `Instagram / portfolio: ${form.link.trim()}` : null,
      form.message.trim() ? `Message: ${form.message.trim()}` : null,
      '',
      'Sent from the website contact page.',
    ]
      .filter((l) => l !== null)
      .join('\n');
    window.open(`https://wa.me/${WHATSAPP_TO}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    setStatus('sent');
  };

  const err = (k) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `f-${k}-err` : undefined });

  return (
    <>
      <Meta
        title="Contact | Bharat Designer Show"
        description="Register for Bharat Designer Show Season 04 in New Delhi. Call or WhatsApp +91 72481 11136 or +91 72481 11146."
      />

      <style>{`
        @keyframes bds-kb { from { transform: scale(1.14); } to { transform: scale(1); } }
        @keyframes bds-pop { from { opacity: 0; transform: translateY(12px) scale(.97); } to { opacity: 1; transform: none; } }

        .bds-gold-bg { background-image: linear-gradient(115deg, #6e470b 0%, #9e6b14 22%, #f5d35e 48%, #c99824 72%, #7d520d 100%); }
        .bds-gold-text { background-image: linear-gradient(115deg, #9c6a13 0%, #f7dc72 48%, #c59320 100%); -webkit-background-clip: text; background-clip: text; color: transparent; }

        .bds-chars { display: inline-block; perspective: 700px; }
        .bds-char { display: inline-block; opacity: 0; transform: translate3d(0,.45em,0) rotateX(-88deg); transform-origin: 50% 100%; transition: transform 1s cubic-bezier(.16,1,.3,1), opacity .6s ease; }
        [data-reveal].in .bds-char { opacity: 1; transform: none; }
        .bds-rv { opacity: 0; translate: 0 34px; transition: opacity 1s cubic-bezier(.16,1,.3,1), translate 1s cubic-bezier(.16,1,.3,1); }
        .bds-rv.in { opacity: 1; translate: 0 0; }

        /* hero: the photo opens once, with a thin golden edge along its slant */
        .bds-rise { display: inline-block; opacity: 0; transform: translateY(.4em); transition: opacity .9s .45s, transform 1s .45s cubic-bezier(.16,1,.3,1); }
        [data-reveal].in .bds-rise { opacity: 1; transform: none; }
        @keyframes bds-hero-img { from { transform: scale(1.12); } to { transform: none; } }
        .bds-hero-photo img { animation: bds-hero-img 2s cubic-bezier(.16,1,.3,1) both; }
        .bds-hero-edge { display: none; }
        @media (min-width: 1024px) {
          @keyframes bds-hero-open { from { clip-path: polygon(100% 0, 100% 0, 100% 100%, 100% 100%); } to { clip-path: polygon(16% 0, 100% 0, 100% 100%, 0 100%); } }
          .bds-hero-photo { clip-path: polygon(16% 0, 100% 0, 100% 100%, 0 100%); animation: bds-hero-open 1.4s cubic-bezier(.77,0,.18,1) both; }
          @keyframes bds-hero-line { from { opacity: 0; } to { opacity: 1; } }
          .bds-hero-edge { display: block; position: absolute; inset: 0 0 0 auto; width: 54%; pointer-events: none; animation: bds-hero-line .8s 1.2s both;
            background: linear-gradient(180deg, #8a5c10, #f3d568 50%, #8f6212); clip-path: polygon(calc(16% - 3px) 0, 16% 0, 0 100%, -3px 100%); margin-right: 0; }
        }

        /* photo panel */
        .bds-slide { transition: opacity 1.4s ease; }
        .bds-slide.on img { animation: bds-kb 7s ease-out both; }

        /* fields: floating label + gold line that draws from the left */
        .bds-input { width: 100%; background: transparent; border: 0; border-bottom: 1px solid rgba(255,255,255,.16); color: #fff; border-radius: 0;
          padding: 1.4rem 0 .6rem; font-size: 1rem; outline: none; }
        .bds-input[aria-invalid='true'] { border-bottom-color: #f87171; }
        .bds-label { position: absolute; left: 2rem; top: 1.35rem; color: rgba(255,255,255,.5); font-size: .95rem; pointer-events: none;
          transform-origin: left top; transition: transform .35s cubic-bezier(.16,1,.3,1), color .3s, letter-spacing .3s; }
        .bds-input:focus ~ .bds-label, .bds-input:not(:placeholder-shown) ~ .bds-label { transform: translateY(-1.2rem) scale(.72); color: #f5d35e; letter-spacing: .14em; text-transform: uppercase; }
        .bds-line { position: absolute; left: 2rem; right: 0; bottom: 0; height: 1px; background: #f5d35e; transform: scaleX(0); transform-origin: left; transition: transform .6s cubic-bezier(.16,1,.3,1); }
        .bds-input:focus ~ .bds-line { transform: scaleX(1); }
        .bds-field:focus-within .bds-n { color: #f5d35e; }
        textarea.bds-input { resize: vertical; min-height: 7rem; }

        .bds-pill { transition: background .35s, color .35s, border-color .35s, transform .35s cubic-bezier(.16,1,.3,1); }
        .bds-pill:hover { transform: translateY(-2px); }
        .bds-send { background-size: 200% 100%; transition: background-position .6s ease, transform .4s cubic-bezier(.16,1,.3,1), box-shadow .4s; }
        .bds-send:hover { background-position: 100% 0; transform: translateY(-2px); box-shadow: 0 18px 50px -12px rgba(245,211,94,.8); }
        .bds-done { animation: bds-pop .5s cubic-bezier(.16,1,.3,1) both; }

        @media (prefers-reduced-motion: reduce) {
          .bds-char, .bds-rv { opacity: 1 !important; transform: none !important; translate: none !important; transition: none !important; }
          .bds-slide.on img, .bds-done, .bds-hero-photo, .bds-hero-photo img, .bds-hero-edge { animation: none !important; }
          .bds-rise { opacity: 1; transform: none; transition: none; }
          .bds-pill, .bds-send { transition: none !important; transform: none !important; }
        }
      `}</style>

      <main className="bg-black text-white">
        {/* ═════ HERO: the words on black, a slanted photo running to the edge of the screen ═════ */}
        <section className="relative overflow-hidden lg:h-[min(100svh,860px)] lg:min-h-[600px]">
          <div className="relative z-10 flex h-full items-center px-6 pb-12 pt-32 md:px-12 lg:pb-10 lg:pt-28">
            <div className="container mx-auto max-w-7xl">
              <div data-reveal="" className="lg:max-w-[46%]">
                <p className="mb-5 text-sm text-[#f5d35e]">Season 04, New Delhi, April. Registrations are open.</p>
                <h1 className="text-[clamp(2.8rem,15.5vw,3.75rem)] font-bold uppercase leading-[.95] tracking-tighter md:text-8xl">
                  <Chars text="Contact" start={80} />
                  <br />
                  <span className="bds-gold-text bds-rise">us</span>
                </h1>
                <p className="mt-6 max-w-md text-sm font-light leading-7 text-white/70 md:text-base">
                  Designers, models, brands and press: fill in the form and our team will get back to you for the New Delhi season.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href="#contact-form" className="bds-gold-bg rounded-full px-7 py-3.5 text-sm font-medium text-black transition hover:brightness-110">
                    Fill in the form
                  </a>
                  <a href={`tel:+${PHONES[0].e164}`} className="rounded-full border border-[#c99824]/70 px-7 py-3.5 text-sm font-medium text-[#f5d35e] transition hover:bg-[#c99824]/20">
                    Call {PHONES[0].display}
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="bds-hero-photo relative h-[58svh] overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[54%]">
            <img src={HERO_PHOTO} alt="Three models in black and gold sarees on the runway" className="h-full w-full object-cover object-[50%_40%]" />
          </div>
          <span className="bds-hero-edge" aria-hidden="true" />
        </section>

        {/* ═════ PHOTO PANEL + FORM ═════ */}
        <section className="px-4 py-14 md:px-12 md:py-20">
          <div className="container mx-auto grid max-w-7xl gap-6 lg:grid-cols-[.85fr_1.15fr]">
            {/* left: photo panel with the contact details */}
            <aside data-reveal="" className="bds-rv relative min-h-[700px] overflow-hidden rounded-[2rem] border border-[#d4af37]/40 sm:min-h-[560px] lg:sticky lg:top-24 lg:h-[calc(100vh-8rem)]">
              {SLIDES.map((src, i) => (
                <div key={src} className={`bds-slide absolute inset-0 overflow-hidden ${slide === i ? 'on' : ''}`} style={{ opacity: slide === i ? 1 : 0 }} aria-hidden="true">
                  <img src={src} alt="" className="h-full w-full object-cover object-top" />
                </div>
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/10" />

              <div className="absolute right-5 top-5 flex gap-1.5" aria-hidden="true">
                {SLIDES.map((_, i) => (
                  <span key={i} className={`h-1 rounded-full transition-all duration-500 ${slide === i ? 'w-8 bg-[#f5d35e]' : 'w-3 bg-white/30'}`} />
                ))}
              </div>

              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#f5d35e]">Talk to the team</p>
                <ul className="mt-5 space-y-4">
                  {PHONES.map((ph) => (
                    <li key={ph.e164} className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.3em] text-white/50">{ph.label}</p>
                        <a href={`tel:+${ph.e164}`} className="text-2xl font-bold tracking-tight transition hover:text-[#f5d35e] md:text-3xl">
                          {ph.display}
                        </a>
                      </div>
                      <div className="flex gap-2">
                        <a href={`tel:+${ph.e164}`} aria-label={`Call ${ph.display}`} className="bds-gold-bg flex h-10 w-10 items-center justify-center rounded-full text-black">
                          <PhoneIcon />
                        </a>
                        <a href={`https://wa.me/${ph.e164}`} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${ph.display}`} className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c99824]/70 text-[#f5d35e] transition hover:bg-[#c99824]/20">
                          <WhatsAppIcon />
                        </a>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 space-y-3">
                  {OFFICES.map((o) => (
                    <p key={o.label} className="text-sm font-light leading-6 text-white/75">
                      <span className="block font-semibold text-[#f5d35e]">{o.label}</span>
                      {o.address}
                    </p>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#f5d35e]">
                  <a href={IG} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                    @bharat_designer_show ↗
                  </a>
                  <a href={DREAMZ_IG} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                    @dreamzproductionhouse_ ↗
                  </a>
                </div>
              </div>
            </aside>

            {/* right: the form */}
            <div id="contact-form" data-reveal="" className="bds-rv scroll-mt-28 rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#14110a] via-[#0b0b0b] to-black p-6 md:p-10" style={{ transitionDelay: '150ms' }}>
              {status === 'sent' ? (
                <div className="bds-done flex min-h-[520px] flex-col items-start justify-center" role="status">
                  <span className="bds-gold-bg flex h-16 w-16 items-center justify-center rounded-full text-2xl text-black">✓</span>
                  <h2 className="mt-6 text-4xl font-bold uppercase leading-[0.95] tracking-tighter md:text-6xl">
                    Thank you, <span className="bds-gold-text">{form.name.trim().split(' ')[0]}.</span>
                  </h2>
                  <p className="mt-4 max-w-md text-sm font-light leading-7 text-white/65 md:text-base">
                    WhatsApp opened with your details filled in. Press send there and our team will get back to you.
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <button type="button" onClick={onSubmit} className="bds-gold-bg rounded-full px-7 py-3.5 text-sm font-semibold text-black">
                      Open WhatsApp again
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setForm(empty);
                        setStatus('idle');
                      }}
                      className="rounded-full border border-[#c99824]/70 px-7 py-3.5 text-sm font-medium text-[#f5d35e] hover:bg-[#c99824]/20"
                    >
                      Send another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate>
                  <h2 className="text-3xl font-bold uppercase leading-[0.95] tracking-tighter md:text-5xl">
                    Register your <span className="bds-gold-text italic">interest</span>
                  </h2>
                  <p className="mt-3 text-sm font-light text-white/55">Fields marked * are needed.</p>

                  <fieldset className="mt-9">
                    <legend className="mb-4 text-[10px] font-bold uppercase tracking-[0.35em] text-white/55">I am a *</legend>
                    <div className="flex flex-wrap gap-2">
                      {ROLES.map((r, i) => (
                        <label
                          key={r}
                          className={`bds-pill cursor-pointer rounded-full border px-5 py-2.5 text-sm focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#f5d35e] ${
                            role === i ? 'bds-gold-bg border-transparent font-medium text-black' : 'border-white/20 text-white/75 hover:border-[#c99824]/70 hover:text-white'
                          }`}
                        >
                          <input type="radio" name="role" checked={role === i} onChange={() => setRole(i)} className="sr-only" />
                          {r}
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div className="mt-8 grid gap-x-8 gap-y-7 md:grid-cols-2">
                    <Field n="01" id="f-name" label="Full name *" error={errors.name}>
                      <input id="f-name" className="bds-input" placeholder=" " autoComplete="name" value={form.name} onChange={set('name')} maxLength={60} {...err('name')} />
                    </Field>
                    <Field n="02" id="f-phone" label="Phone / WhatsApp *" error={errors.phone}>
                      <input id="f-phone" className="bds-input" placeholder=" " type="tel" inputMode="tel" autoComplete="tel" value={form.phone} onChange={set('phone')} maxLength={18} {...err('phone')} />
                    </Field>
                    <Field n="03" id="f-email" label="Email" error={errors.email}>
                      <input id="f-email" className="bds-input" placeholder=" " type="email" autoComplete="email" value={form.email} onChange={set('email')} maxLength={80} {...err('email')} />
                    </Field>
                    <Field n="04" id="f-city" label="City *" error={errors.city}>
                      <input id="f-city" className="bds-input" placeholder=" " autoComplete="address-level2" value={form.city} onChange={set('city')} maxLength={40} {...err('city')} />
                    </Field>
                    <Field n="05" id="f-link" label="Instagram / portfolio link" className="md:col-span-2">
                      <input id="f-link" className="bds-input" placeholder=" " value={form.link} onChange={set('link')} maxLength={120} />
                    </Field>
                    <Field n="06" id="f-message" label="Your message" className="md:col-span-2">
                      <textarea id="f-message" className="bds-input" placeholder=" " rows={4} value={form.message} onChange={set('message')} maxLength={600} />
                    </Field>
                  </div>

                  <div className="mt-10 flex flex-wrap items-center gap-5">
                    <button
                      type="submit"
                      className="bds-send group inline-flex items-center gap-3 rounded-full px-9 py-4 text-sm font-semibold text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5d35e]"
                      style={{ backgroundImage: 'linear-gradient(115deg, #7d520d 0%, #c99824 25%, #f5d35e 50%, #c99824 75%, #7d520d 100%)' }}
                    >
                      Send on WhatsApp
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-black text-[#f5d35e] transition-transform group-hover:translate-x-1">→</span>
                    </button>
                    <p className="max-w-xs text-xs font-light leading-5 text-white/45">Opens WhatsApp with your details filled in. Just press send.</p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* ═════ MAP ═════ */}
        <section aria-label="Find us" className="px-4 pb-16 md:px-12 md:pb-24">
          <div data-reveal="" className={`bds-rv container mx-auto grid max-w-7xl gap-6 ${OFFICES.length > 1 ? 'md:grid-cols-2' : ''}`}>
            {OFFICES.map((o) => (
              <div key={o.label} className="flex flex-col overflow-hidden rounded-[2rem] border border-[#d4af37]/40">
                <iframe
                  title={`${o.label} on Google Maps`}
                  src={o.embed}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-[300px] w-full md:h-[380px]"
                  style={{ filter: 'invert(.92) hue-rotate(180deg) saturate(1.4)' }} /* dark map that keeps the pin red */
                />
                <div className="flex flex-1 flex-wrap items-center justify-between gap-4 border-t border-[#d4af37]/40 p-5 md:p-7">
                  <div className="min-w-0 flex-1 basis-56">
                    <h2 className="text-xl font-bold text-[#f5d35e] md:text-2xl">{o.label}</h2>
                    <p className="mt-1.5 text-sm font-light leading-6 text-white/75">{o.address}</p>
                  </div>
                  <a href={o.link} target="_blank" rel="noopener noreferrer" aria-label={`Directions to ${o.label}`} className="bds-gold-bg shrink-0 rounded-full px-5 py-2.5 text-xs font-semibold text-black">
                    Directions ↗
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

export default ContactPage;