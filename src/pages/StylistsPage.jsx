import React from 'react';
import Meta from '../components/Meta.jsx';

/* ═══════════════════════════════ THE STYLIST ═══════════════════════════════
   `work` comes from a Himalayan Buzz profile (himalayanbuzz.com/?p=15317). Leave `instagram` as '' to hide the link. */
const stylist = {
  name: 'Ganesh Vyas',
  image: '/stylist/ganesh.jpeg',
  about: 'Ganesh styles the looks at Bharat Designer Show, with years of work on India’s biggest runways behind him.',
  work: ['Lakmé Fashion Week', 'Wills India Fashion Week', 'Amazon Fashion Week', 'Delhi Times Fashion Week'],
  instagram: '',
};

function StylistsPage() {
  const s = stylist;
  return (
    <>
      <Meta title={`${s.name}, Stylist | Bharat Designer Show`} description={`${s.name} is the stylist at Bharat Designer Show.`} />

      <style>{`
        @keyframes st-open { from { clip-path: inset(100% 0 0 0); } to { clip-path: inset(0 0 0 0); } }
        @keyframes st-up { from { opacity: 0; transform: translateY(22px); } to { opacity: 1; transform: none; } }
        .st-open { animation: st-open 1.2s cubic-bezier(.76,0,.18,1) .1s both; }
        .st-up > * { animation: st-up .8s cubic-bezier(.16,1,.3,1) both; }
        .st-up > :nth-child(1) { animation-delay: .5s; }
        .st-up > :nth-child(2) { animation-delay: .6s; }
        .st-up > :nth-child(3) { animation-delay: .7s; }
        .st-up > :nth-child(4) { animation-delay: .8s; }
        .st-up > :nth-child(5) { animation-delay: .9s; }
        @media (prefers-reduced-motion: reduce) { .st-open, .st-up > * { animation: none; } }
      `}</style>

      <main className="bg-black text-white">
        <section className="mx-auto grid max-w-6xl items-center gap-9 px-5 pb-16 pt-28 md:min-h-[100svh] md:grid-cols-[auto_1fr] md:gap-14 md:px-12 md:pb-12 md:pt-32 lg:gap-24">
          {/* the whole portrait, uncropped; on large screens it is sized to fit one screen */}
          <div className="st-open aspect-[2/3] overflow-hidden bg-zinc-900 md:w-[clamp(280px,min(38vw,50svh),520px)]">
            <img src={s.image} alt={`${s.name}, stylist`} className="h-full w-full object-cover" />
          </div>

          <div className="st-up">
            <p className="text-xl font-light text-[#e8be48] md:text-2xl">Stylist</p>
            <h1 className="mt-2 text-[15vw] font-bold leading-[.95] tracking-tight md:text-[clamp(3rem,7vw,6.5rem)]">{s.name}</h1>
            <p className="mt-6 max-w-md text-base font-light leading-7 text-white/80 md:text-lg md:leading-8">{s.about}</p>
            <ul className="mt-8 max-w-md border-t border-white/20">
              {s.work.map((w) => (
                <li key={w} className="border-b border-white/20 py-3 text-base font-medium md:text-lg">
                  {w}
                </li>
              ))}
            </ul>
            {s.instagram ? (
              <a href={s.instagram} target="_blank" rel="noopener noreferrer" className="mt-7 inline-block text-base text-[#e8be48] underline-offset-4 hover:underline">
                Instagram ↗
              </a>
            ) : null}
          </div>
        </section>
      </main>
    </>
  );
}

export default StylistsPage;