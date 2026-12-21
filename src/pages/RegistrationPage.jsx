import React, { useEffect, useMemo, useRef, useState } from 'react';
import Meta from '../components/Meta.jsx';
/* ═══════════════════════════════ SETTINGS ═══════════════════════════════
   API_URL: when your backend is ready, put its address here. The form is then
   sent there as multipart/form-data (all fields + images).
   While it is empty, the details open in WhatsApp for the BDS team instead. */
const API_URL = '';
const WHATSAPP = '917248111136';
const PHONES = ['+91 72481 11136', '+91 72481 11146'];
const MAX_MB = 2;
const MAX_COLLECTION = 5;

const productTypes = [
  'Men’s wear',
  'Women’s wear',
  'Ethnic wear',
  'Street wear',
  'Bridal',
  'Ready to wear',
  'Sustainable clothing',
  'Swim wear',
  'Accessories',
  'Other',
];

const seasons = [
  { value: 'Season 4 · Mumbai · April', title: 'Season 04', note: 'Mumbai · April', open: true },
];

const steps = [
  { id: 'drg-brand', no: '01', title: 'Designer & brand' },
  { id: 'drg-collection', no: '02', title: 'Collection' },
  { id: 'drg-images', no: '03', title: 'Images' },
];

const REQUIRED = {
  'drg-brand': ['designerName', 'brandName', 'brandAge', 'country', 'city', 'mobile', 'email', 'links'],
  'drg-collection': ['season'],
  'drg-images': [],
};

const mb = (bytes) => (bytes / (1024 * 1024)).toFixed(1);
const size = (bytes) => (bytes < 100 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${mb(bytes)} MB`);

/* ═══════════════════════════════ SMALL PIECES ═══════════════════════════════ */
function Field({ label, name, required, type = 'text', placeholder, textarea, span, autoComplete, inputMode }) {
  const Tag = textarea ? 'textarea' : 'input';
  return (
    <label className={`drg-field block ${span ? 'sm:col-span-2' : ''}`}>
      <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/55">
        {label}
        {required ? <span className="text-[#f5d35e]"> *</span> : null}
      </span>
      <Tag
        name={name}
        type={textarea ? undefined : type}
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={inputMode}
        rows={textarea ? 4 : undefined}
        className={`drg-input mt-2 w-full rounded-xl border border-white/12 bg-white/[0.03] px-4 py-3.5 text-[15px] text-white placeholder:text-white/25 ${textarea ? 'min-h-28 resize-y' : ''}`}
      />
      <span className="drg-bar bds-gold-bg block h-px" aria-hidden="true" />
    </label>
  );
}

function SectionCard({ id, no, title, hint, children }) {
  return (
    <section id={id} data-drg-step className="drg-card drg-rise scroll-mt-28 rounded-[28px] border border-white/10 bg-gradient-to-br from-[#120f0a] to-[#080706] p-5 sm:p-8" aria-labelledby={`${id}-t`}>
      <header className="mb-7 flex items-end justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#f5d35e]">Step {no}</p>
          <h2 id={`${id}-t`} className="bds-d mt-2 text-3xl uppercase leading-none sm:text-4xl">
            {title}
          </h2>
        </div>
        {hint ? <p className="hidden max-w-[14rem] text-right text-xs leading-5 text-white/40 sm:block">{hint}</p> : null}
        <span className="bds-d text-5xl leading-none text-white/[0.06] sm:hidden" aria-hidden="true">
          {no}
        </span>
      </header>
      {children}
    </section>
  );
}

function Dropzone({ label, name, required, multiple, files, error, onFiles, help }) {
  const inputRef = useRef(null);
  const [over, setOver] = useState(false);
  const previews = useMemo(() => files.map((f) => ({ name: f.name, size: f.size, url: URL.createObjectURL(f) })), [files]);
  useEffect(() => () => previews.forEach((p) => URL.revokeObjectURL(p.url)), [previews]);

  const take = (list) => {
    const arr = Array.from(list || []);
    onFiles(arr, inputRef.current);
  };

  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/55">
        {label}
        {required ? <span className="text-[#f5d35e]"> *</span> : null}
      </p>
      <label
        onDragOver={(e) => {
          e.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setOver(false);
          if (inputRef.current && e.dataTransfer.files?.length) {
            inputRef.current.files = e.dataTransfer.files;
            take(e.dataTransfer.files);
          }
        }}
        className={`drg-drop group relative mt-2 flex min-h-[170px] cursor-pointer flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border border-dashed px-5 py-6 text-center transition ${
          over ? 'border-[#f5d35e] bg-[#f5d35e]/[0.07]' : error ? 'border-red-400/70 bg-red-500/[0.04]' : 'border-white/20 bg-white/[0.02] hover:border-[#f5d35e]/70'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          name={name}
          accept="image/jpeg,image/png"
          multiple={multiple}
          required={required}
          onChange={(e) => take(e.target.files)}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        />
        {previews.length ? (
          <div className="pointer-events-none flex flex-wrap justify-center gap-2">
            {previews.map((p) => (
              <figure key={p.url} className="drg-thumb relative h-20 w-16 overflow-hidden rounded-lg border border-[#d4af37]/50">
                <img src={p.url} alt="" className="h-full w-full object-cover" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-black/70 py-0.5 text-[9px] text-white/80">{size(p.size)}</figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <span className="drg-icon flex h-12 w-12 items-center justify-center rounded-full border border-[#d4af37]/50 text-xl text-[#f5d35e] transition group-hover:-translate-y-1 group-hover:bg-[#f5d35e] group-hover:text-black" aria-hidden="true">
            ↑
          </span>
        )}
        <span className="text-sm text-white/80">
          {previews.length ? (
            <>
              {previews.length} {previews.length === 1 ? 'image' : 'images'} selected · <span className="text-[#f5d35e] underline underline-offset-4">change</span>
            </>
          ) : (
            <>
              Drop {multiple ? 'images' : 'an image'} here or <span className="text-[#f5d35e] underline underline-offset-4">browse</span>
            </>
          )}
        </span>
        <span className="text-xs text-white/40">{help}</span>
      </label>
      {error ? (
        <p className="mt-2 text-xs text-red-300" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

/* ═══════════════════════════════ PAGE ═══════════════════════════════ */
export default function DesignerRegistrationPage() {
  const formRef = useRef(null);
  const [types, setTypes] = useState([]);
  const [typeError, setTypeError] = useState('');
  const [profile, setProfile] = useState([]);
  const [profileError, setProfileError] = useState('');
  const [collection, setCollection] = useState([]);
  const [collectionError, setCollectionError] = useState('');
  const [done, setDone] = useState({});
  const [active, setActive] = useState(steps[0].id);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | whatsapp | error
  const [statusMsg, setStatusMsg] = useState('');

  /* reveal on scroll + which step is on screen */
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const els = document.querySelectorAll('.drg-rise');
    let io1 = null;
    if (reduce || !('IntersectionObserver' in window)) els.forEach((e) => e.classList.add('in'));
    else {
      io1 = new IntersectionObserver(
        (list) =>
          list.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add('in');
              io1.unobserve(e.target);
            }
          }),
        { threshold: 0.12 }
      );
      els.forEach((e) => io1.observe(e));
    }
    const io2 =
      'IntersectionObserver' in window
        ? new IntersectionObserver(
            (list) => list.forEach((e) => e.isIntersecting && setActive(e.target.id)),
            { rootMargin: '-45% 0px -50% 0px' }
          )
        : null;
    document.querySelectorAll('[data-drg-step]').forEach((e) => io2?.observe(e));
    return () => {
      io1?.disconnect();
      io2?.disconnect();
    };
  }, [status]);

  /* tick a step when its required fields are filled */
  const checkSteps = () => {
    const f = formRef.current;
    if (!f) return;
    const next = {};
    steps.forEach((s) => {
      const fieldsOk = REQUIRED[s.id].every((n) => {
        const el = f.elements[n];
        return el && (el.value || '').trim() && (el.checkValidity ? el.checkValidity() : true);
      });
      if (s.id === 'drg-collection') next[s.id] = fieldsOk && types.length > 0;
      else if (s.id === 'drg-images') next[s.id] = profile.length > 0 && !profileError && !collectionError;
      else next[s.id] = fieldsOk;
    });
    setDone(next);
  };
  useEffect(checkSteps, [types, profile, collection, profileError, collectionError]); // eslint-disable-line react-hooks/exhaustive-deps

  const progress = Math.round((Object.values(done).filter(Boolean).length / steps.length) * 100);

  const toggleType = (t) => {
    setTypeError('');
    setTypes((v) => (v.includes(t) ? v.filter((x) => x !== t) : [...v, t]));
  };

  const onProfile = (files, input) => {
    setProfileError('');
    const f = files[0];
    if (f && f.size > MAX_MB * 1024 * 1024) {
      setProfileError(`Profile/logo image must be ${MAX_MB} MB or smaller (this one is ${mb(f.size)} MB).`);
      setProfile([]);
      if (input) input.value = '';
      return;
    }
    setProfile(f ? [f] : []);
  };

  const onCollection = (files, input) => {
    setCollectionError('');
    if (files.length > MAX_COLLECTION) {
      setCollectionError(`Please upload no more than ${MAX_COLLECTION} collection images.`);
      setCollection([]);
      if (input) input.value = '';
      return;
    }
    const big = files.find((f) => f.size > MAX_MB * 1024 * 1024);
    if (big) {
      setCollectionError(`Each collection image must be ${MAX_MB} MB or smaller (${big.name} is ${mb(big.size)} MB).`);
      setCollection([]);
      if (input) input.value = '';
      return;
    }
    setCollection(files);
  };

  const jumpTo = (id) => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const f = formRef.current;
    let firstBad = null;
    if (!types.length) {
      setTypeError('Select at least one product type.');
      firstBad = firstBad || 'drg-collection';
    }
    if (!profile.length) {
      setProfileError('Please add your profile or logo image.');
      firstBad = firstBad || 'drg-images';
    }
    if (!f.checkValidity()) {
      const bad = f.querySelector(':invalid');
      bad?.focus({ preventScroll: true });
      bad?.closest('[data-drg-step]') && jumpTo(bad.closest('[data-drg-step]').id);
      f.reportValidity();
      return;
    }
    if (firstBad || profileError || collectionError) {
      jumpTo(firstBad || 'drg-images');
      return;
    }

    const data = new FormData(f);
    data.delete('productTypes');
    types.forEach((t) => data.append('productTypes', t));

    if (API_URL) {
      setStatus('sending');
      try {
        const res = await fetch(API_URL, { method: 'POST', body: data });
        if (!res.ok) throw new Error(String(res.status));
        setStatus('sent');
      } catch {
        setStatus('error');
        setStatusMsg('We could not send your application. Please try again, or reach us on WhatsApp.');
      }
      return;
    }

    /* no backend yet: send the details to the team on WhatsApp */
    const g = (k) => (data.get(k) || '').toString().trim();
    const text = [
      'Designer registration · Bharat Designer Show',
      '',
      `Season: ${g('season')}`,
      `Designer: ${g('designerName')}`,
      `Brand: ${g('brandName')}`,
      g('collectionName') && `Collection: ${g('collectionName')}`,
      `Age of brand: ${g('brandAge')}`,
      `City: ${g('city')}, ${g('country')}`,
      `Mobile: ${g('mobile')}`,
      `Email: ${g('email')}`,
      `Links: ${g('links')}`,
      `Product type: ${types.join(', ')}`,
      g('description') && `About: ${g('description')}`,
      '',
      `I will attach my logo${collection.length ? ` and ${collection.length} collection photo(s)` : ''} in this chat.`,
    ]
      .filter((l) => l !== '' && l !== undefined && l !== false)
      .join('\n');
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    setStatus('whatsapp');
  };

  const resetAll = () => {
    formRef.current?.reset();
    setTypes([]);
    setProfile([]);
    setCollection([]);
    setStatus('idle');
    setStatusMsg('');
    window.scrollTo({ top: 0 });
  };

  return (
    <>
      <Meta title="Designer Registration | Bharat Designer Show" description="Register your fashion brand and collection for Bharat Designer Show Season 04 in Mumbai." />

      <style>{`
        html, body, .page-wrapper { overflow-x: clip !important; }
        .page-transition-wrapper { overflow: clip !important; }
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Manrope:wght@400;500;600;700&display=swap');
        .drg { font-family: "Manrope", Arial, sans-serif; }
        .bds-d { font-family: "Cormorant Garamond", Georgia, serif; }
        .bds-gold-bg { background-image: linear-gradient(115deg, #6e470b 0%, #9e6b14 22%, #f5d35e 48%, #c99824 72%, #7d520d 100%); }
        .bds-gold-text { background-image: linear-gradient(115deg, #9c6a13 0%, #f7dc72 48%, #c59320 100%); -webkit-background-clip: text; background-clip: text; color: transparent; }

        /* hero */
        .drg-word { display: inline-block; overflow: hidden; vertical-align: bottom; padding-bottom: .06em; }
        .drg-word > span { display: inline-block; transform: translateY(105%) rotate(5deg); transform-origin: 0 100%; animation: drg-up 1.1s cubic-bezier(.16,1,.3,1) forwards; }
        @keyframes drg-up { to { transform: none; } }
        @keyframes drg-fade { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
        .drg-fade { opacity: 0; animation: drg-fade .9s cubic-bezier(.16,1,.3,1) forwards; }
        @keyframes drg-ken { from { transform: scale(1.15); } to { transform: scale(1); } }
        .drg-ken { animation: drg-ken 2.4s cubic-bezier(.16,1,.3,1) both; }
        @keyframes drg-open { from { clip-path: inset(18% 16% round 28px); } to { clip-path: inset(0 0 round 28px); } }
        .drg-open { animation: drg-open 1.5s cubic-bezier(.77,0,.18,1) .2s both; }
        @keyframes drg-pulse { 0%,100% { opacity: .45; } 50% { opacity: 1; } }
        @keyframes drg-spin { to { transform: rotate(360deg); } }

        /* cards rise in */
        .drg-rise { opacity: 0; transform: translateY(40px); transition: opacity .9s ease, transform 1.1s cubic-bezier(.16,1,.3,1); }
        .drg-rise.in { opacity: 1; transform: none; }

        /* inputs: a gold line draws under the field in focus */
        .drg-input { outline: none; transition: border-color .3s, background-color .3s; }
        .drg-input:hover { border-color: rgba(255,255,255,.25); }
        .drg-input:focus { border-color: rgba(245,211,94,.7); background-color: rgba(245,211,94,.04); }
        .drg-input:user-invalid { border-color: rgba(248,113,113,.7); }
        .drg-bar { transform: scaleX(0); transform-origin: left; transition: transform .5s cubic-bezier(.16,1,.3,1); margin: -1px 14px 0; }
        .drg-field:focus-within .drg-bar { transform: scaleX(1); }
        select.drg-input option { background: #111; }

        /* product type pills */
        .drg-pill { transition: background-color .3s, border-color .3s, color .3s, transform .35s cubic-bezier(.16,1,.3,1); }
        .drg-pill:hover { transform: translateY(-2px); border-color: rgba(245,211,94,.6); }
        .drg-pill .tick { transform: scale(0); transition: transform .35s cubic-bezier(.16,1,.3,1); }
        .drg-pill.on .tick { transform: scale(1); }

        @keyframes drg-pop { from { opacity: 0; transform: scale(.85); } to { opacity: 1; transform: none; } }
        .drg-thumb { animation: drg-pop .45s cubic-bezier(.16,1,.3,1) both; }

        .drg-cta { background-image: linear-gradient(100deg, transparent 30%, rgba(255,255,255,.6) 50%, transparent 70%), linear-gradient(115deg, #6e470b 0%, #9e6b14 22%, #f5d35e 48%, #c99824 72%, #7d520d 100%);
          background-size: 250% 100%, 100% 100%; background-repeat: no-repeat; background-position: 200% 0, 0 0; transition: background-position .9s ease, transform .35s, box-shadow .35s; }
        .drg-cta:hover { background-position: -60% 0, 0 0; transform: translateY(-2px); box-shadow: 0 18px 40px -16px rgba(245,211,94,.7); }

        .drg-dot { transform: scale(0); transition: transform .3s; }
        input:checked + span .drg-dot { transform: scale(1); }
        .drg-step { transition: color .3s, background-color .3s, border-color .3s; }

        @media (prefers-reduced-motion: reduce) {
          .drg-word > span, .drg-fade, .drg-ken, .drg-open, .drg-thumb { animation: none !important; opacity: 1 !important; transform: none !important; clip-path: none !important; }
          .drg-rise { opacity: 1; transform: none; transition: none; }
          .drg-bar, .drg-pill, .drg-pill .tick, .drg-cta { transition: none !important; }
        }
      `}</style>

      <main className="drg min-h-screen bg-black text-white">
        {/* ═════ HERO ═════ */}
        <section className="relative overflow-hidden px-5 pb-14 pt-28 md:px-10 md:pb-20 md:pt-36">
          <span className="pointer-events-none absolute -left-40 top-10 h-[34rem] w-[34rem] rounded-full bg-[#c99824]/10 blur-[120px]" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.15fr_.85fr] lg:gap-16">
            <div>
              <p className="drg-fade flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.45em] text-[#f5d35e]">
                <span className="bds-gold-bg inline-block h-px w-8" />
                Designer registration · Season 04
              </p>
              <h1 className="bds-d mt-5 text-5xl uppercase leading-[.95] sm:text-6xl md:text-7xl">
                {[['Your', 'work.'], ['Your', 'story.'], ['Your', 'runway.']].map((line, li) => (
                  <span key={li} className="block">
                    {line.map((w, wi) => (
                      <React.Fragment key={w}>
                        <span className="drg-word">
                          <span className={li === 2 ? 'bds-gold-text italic' : ''} style={{ animationDelay: `${150 + (li * 2 + wi) * 90}ms` }}>
                            {w}
                          </span>
                        </span>{' '}
                      </React.Fragment>
                    ))}
                  </span>
                ))}
              </h1>
              <p className="drg-fade mt-6 max-w-md text-sm leading-7 text-white/60 md:text-base" style={{ animationDelay: '700ms' }}>
                Introduce your brand and collection to Bharat Designer Show. Three short steps, about five minutes.
              </p>
              <div className="drg-fade mt-8 flex flex-wrap gap-3" style={{ animationDelay: '850ms' }}>
                <button type="button" onClick={() => jumpTo('drg-brand')} className="drg-cta rounded-full px-7 py-3.5 text-sm font-semibold text-black">
                  Start application ↓
                </button>
                <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer" className="rounded-full border border-[#d4af37]/60 px-7 py-3.5 text-sm font-semibold text-[#f5d35e] transition hover:bg-[#c99824]/15">
                  Questions? WhatsApp us
                </a>
              </div>
              <ol className="drg-fade mt-10 grid max-w-lg grid-cols-3 divide-x divide-white/10 border-y border-white/10 py-4" style={{ animationDelay: '1000ms' }}>
                {steps.map((s) => (
                  <li key={s.id} className="px-3 first:pl-0">
                    <span className="bds-d bds-gold-text text-2xl">{s.no}</span>
                    <span className="mt-1 block text-[11px] uppercase tracking-wider text-white/55">{s.title}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="relative">
              <div className="drg-open relative aspect-[4/5] overflow-hidden rounded-[28px] border border-[#d4af37]/40 sm:aspect-[16/11] lg:aspect-[4/5]">
<img
  src="/hero/s50.JPG"
  alt="A designer's collection on the Bharat Designer Show runway"
  className="drg-ken h-full w-full object-cover object-top"
/>                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 md:p-6">
                  <div>
                    <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.3em] text-[#f5d35e]">
                      <span className="h-2 w-2 rounded-full bg-[#f5d35e]" style={{ animation: 'drg-pulse 1.4s infinite' }} />
                      Registrations open
                    </p>
                    <p className="bds-d mt-2 text-3xl uppercase leading-none">Season 04 · Mumbai</p>
                    <p className="mt-1 text-xs text-white/60">April · Dates announced on Instagram</p>
                  </div>
                </div>
              </div>
              <span className="pointer-events-none absolute -right-3 -top-3 hidden h-24 w-24 rounded-full border border-dashed border-[#d4af37]/50 md:block" style={{ animation: 'drg-spin 20s linear infinite' }} aria-hidden="true" />
            </div>
          </div>
        </section>

        {/* ═════ FORM ═════ */}
        <section className="relative border-t border-white/10 bg-[#070605] px-4 py-12 sm:px-5 md:px-10 md:py-20">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[280px_1fr] lg:gap-14">
            {/* progress: a sticky rail on desktop, a bar on mobile */}
            <aside className="sticky top-16 z-20 self-start lg:top-28">
              <div className="-mx-4 border-b border-white/10 bg-[#070605]/90 px-4 py-3 backdrop-blur-md sm:-mx-5 sm:px-5 lg:static lg:mx-0 lg:border-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.3em] text-white/50">
                  <span>Your application</span>
                  <span className="text-[#f5d35e]">{progress}%</span>
                </div>
                <div className="mt-2 h-px bg-white/10">
                  <div className="bds-gold-bg h-full origin-left transition-transform duration-700" style={{ transform: `scaleX(${progress / 100})` }} />
                </div>
                <ol className="mt-3 flex gap-2 lg:mt-6 lg:flex-col lg:gap-1">
                  {steps.map((s) => {
                    const on = active === s.id;
                    const ok = done[s.id];
                    return (
                      <li key={s.id} className="flex-1">
                        <button
                          type="button"
                          onClick={() => jumpTo(s.id)}
                          aria-current={on ? 'step' : undefined}
                          className={`drg-step flex w-full items-center gap-2 rounded-full border px-2.5 py-1.5 text-left text-[11px] lg:gap-3 lg:rounded-xl lg:px-3 lg:py-3 lg:text-sm ${
                            on ? 'border-[#d4af37]/60 bg-[#f5d35e]/[0.06] text-white' : 'border-transparent text-white/50 hover:text-white'
                          }`}
                        >
                          <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[10px] font-bold lg:h-8 lg:w-8 ${ok ? 'bds-gold-bg border-transparent text-black' : 'border-white/20'}`}>
                            {ok ? '✓' : s.no}
                          </span>
                          <span className="truncate">{s.title}</span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </div>

              <div className="mt-8 hidden rounded-2xl border border-white/10 p-5 lg:block">
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/45">Need help?</p>
                {PHONES.map((p) => (
                  <a key={p} href={`tel:${p.replace(/\s/g, '')}`} className="mt-2 block text-sm font-semibold text-white transition hover:text-[#f5d35e]">
                    {p}
                  </a>
                ))}
                <p className="mt-3 text-xs leading-5 text-white/40">Call or WhatsApp the BDS team.</p>
              </div>
            </aside>

            {/* the form */}
            <div className="min-w-0">
              {status === 'sent' || status === 'whatsapp' ? (
                <div className="drg-rise in rounded-[28px] border border-[#d4af37]/40 bg-gradient-to-br from-[#16120a] to-black p-8 text-center sm:p-12" role="status">
                  <span className="bds-gold-bg mx-auto flex h-16 w-16 items-center justify-center rounded-full text-2xl text-black">✓</span>
                  <h2 className="bds-d mt-6 text-4xl uppercase leading-none sm:text-5xl">
                    {status === 'sent' ? 'Application received' : 'Almost there'}
                  </h2>
                  <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-white/65">
                    {status === 'sent'
                      ? 'Thank you. The Bharat Designer Show team will review your application and contact you with the details for Season 04.'
                      : 'Your details have opened in WhatsApp. Send the message, then attach your logo and collection photos in the same chat. If WhatsApp did not open, use the button below.'}
                  </p>
                  <div className="mt-8 flex flex-wrap justify-center gap-3">
                    {status === 'whatsapp' ? (
                      <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer" className="drg-cta rounded-full px-7 py-3.5 text-sm font-semibold text-black">
                        Open WhatsApp
                      </a>
                    ) : null}
                    <button type="button" onClick={resetAll} className="rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-white/80 transition hover:border-[#f5d35e] hover:text-[#f5d35e]">
                      Register another brand
                    </button>
                  </div>
                </div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} onInput={checkSteps} noValidate className="space-y-6 md:space-y-8">
                  <p className="text-xs text-white/45">
                    Fields marked with <span className="text-[#f5d35e]">*</span> are required.
                  </p>

                  {/* 01 */}
                  <SectionCard id="drg-brand" no="01" title="Designer & brand" hint="Who you are and where we can reach you.">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field label="Designer name" name="designerName" required placeholder="Your full name" autoComplete="name" />
                      <Field label="Brand name" name="brandName" required placeholder="Your brand name" autoComplete="organization" />
                      <Field label="Collection name" name="collectionName" placeholder="Collection name" />
                      <Field label="Age of brand" name="brandAge" required placeholder="e.g. 3 years" />
                      <Field label="Country" name="country" required placeholder="Country" autoComplete="country-name" />
                      <Field label="City" name="city" required placeholder="City" autoComplete="address-level2" />
                      <Field label="Mobile" name="mobile" type="tel" required placeholder="Phone number with country code" autoComplete="tel" inputMode="tel" />
                      <Field label="Email" name="email" type="email" required placeholder="you@example.com" autoComplete="email" />
                      <Field label="Social media / website links" name="links" required placeholder="Instagram, website, etc." textarea span />
                    </div>
                  </SectionCard>

                  {/* 02 */}
                  <SectionCard id="drg-collection" no="02" title="Collection" hint="What you design, and the season you want to show in.">
                    <fieldset>
                      <legend className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/55">
                        Product type <span className="text-[#f5d35e]">*</span>
                      </legend>
                      <p className="mt-1 text-xs text-white/40">Select at least one.</p>
                      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-describedby={typeError ? 'drg-type-err' : undefined}>
                        {productTypes.map((t) => {
                          const on = types.includes(t);
                          return (
                            <label
                              key={t}
                              className={`drg-pill inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2.5 text-sm has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[#f5d35e] ${
                                on ? 'on border-[#f5d35e] bg-[#f5d35e] text-black' : 'border-white/15 text-white/75'
                              }`}
                            >
                              <input type="checkbox" name="productTypes" value={t} checked={on} onChange={() => toggleType(t)} className="sr-only" />
                              <span className={`tick flex h-4 w-4 items-center justify-center rounded-full text-[10px] ${on ? 'bg-black text-[#f5d35e]' : ''}`} aria-hidden="true">
                                ✓
                              </span>
                              {t}
                            </label>
                          );
                        })}
                      </div>
                      {typeError ? (
                        <p id="drg-type-err" className="mt-3 text-xs text-red-300" role="alert">
                          {typeError}
                        </p>
                      ) : null}
                    </fieldset>

                    <div className="mt-8 grid gap-5">
                      <Field label="About / description" name="description" placeholder="Tell us about your brand and collection" textarea />
                    </div>

                    <fieldset className="mt-8">
                      <legend className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/55">
                        Season <span className="text-[#f5d35e]">*</span>
                      </legend>
                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        {seasons.map((s) => (
                          <label
                            key={s.value}
                            className="group relative flex cursor-pointer items-center gap-4 rounded-2xl border border-white/15 p-4 transition hover:border-[#f5d35e]/60 has-[:checked]:border-[#f5d35e] has-[:checked]:bg-[#f5d35e]/[0.06] has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[#f5d35e]"
                          >
                            <input type="radio" name="season" value={s.value} required defaultChecked className="peer sr-only" />
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-white/30 peer-checked:border-[#f5d35e]">
                              <span className="drg-dot h-2.5 w-2.5 rounded-full bg-[#f5d35e]" />
                            </span>
                            <span>
                              <span className="bds-d block text-2xl uppercase leading-none">{s.title}</span>
                              <span className="mt-1 block text-xs text-white/50">{s.note}</span>
                            </span>
                            {s.open ? (
                              <span className="ml-auto rounded-full border border-[#d4af37]/60 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-[#f5d35e]" style={{ animation: 'drg-pulse 1.6s infinite' }}>
                                Open
                              </span>
                            ) : null}
                          </label>
                        ))}
                      </div>
                    </fieldset>
                  </SectionCard>

                  {/* 03 */}
                  <SectionCard id="drg-images" no="03" title="Images" hint={`JPG or PNG, up to ${MAX_MB} MB each.`}>
                    <div className="grid gap-6 sm:grid-cols-2">
                      <Dropzone label="Profile / logo image" name="profileImage" required files={profile} error={profileError} onFiles={onProfile} help={`One image · JPG/PNG · max ${MAX_MB} MB`} />
                      <Dropzone
                        label="Collection images"
                        name="collectionImages"
                        multiple
                        files={collection}
                        error={collectionError}
                        onFiles={onCollection}
                        help={`Up to ${MAX_COLLECTION} photos · JPG/PNG · max ${MAX_MB} MB each`}
                      />
                    </div>
                  </SectionCard>

                  {/* submit */}
                  <div className="drg-rise flex flex-col gap-4 rounded-[28px] border border-white/10 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                    <p className="text-xs leading-5 text-white/50">
                      By submitting, you agree that the Bharat Designer Show team may contact you about Season 04.
                    </p>
                    <button type="submit" disabled={status === 'sending'} className="drg-cta inline-flex shrink-0 items-center justify-center gap-3 rounded-full px-8 py-4 text-sm font-bold uppercase tracking-[0.15em] text-black disabled:opacity-60">
                      {status === 'sending' ? 'Sending…' : 'Submit application'}
                      <span aria-hidden="true">↗</span>
                    </button>
                  </div>
                  {status === 'error' ? (
                    <p className="text-sm text-red-300" role="alert">
                      {statusMsg}
                    </p>
                  ) : null}
                </form>
              )}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}