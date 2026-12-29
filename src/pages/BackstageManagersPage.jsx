import React from 'react';
import Meta from '../components/Meta.jsx';

const HERO = '/hero/_Y7A7857.JPG'; // the wide photo at the top: any wide photo from the public folder

/* ═══════════════════════════════ THE TEAM ═══════════════════════════════
   Photos are in public/showdirecrors. If a face is cut, change `focus`:
   a smaller second number shows more of the top. `zoom` brings the person closer (1 is the full photo). */
const managers = [
  { name: 'Masoom', image: '/showdirecrors/masoom.jpeg', focus: '50% 15%', zoom: 1 },
  { name: 'Vinu Mishra', image: '/showdirecrors/vinu.jpeg', focus: '50% 15%', zoom: 1 },
];

function BackstageManagersPage() {
  return (
    <>
      <Meta title="Backstage Managers | Bharat Designer Show" description="Masoom and Vinu Mishra, the backstage managers of Bharat Designer Show." />

      <style>{`
        .bm-card img { transition: scale .8s cubic-bezier(.16,1,.3,1); }
        .bm-card:hover img { scale: 1.04; }
        .bm-name::after { content: ''; display: block; width: 28px; height: 2px; margin-top: 12px; background: #f5d35e; transition: width .5s cubic-bezier(.16,1,.3,1); }
        .bm-card:hover .bm-name::after { width: 84px; }
        @media (prefers-reduced-motion: reduce) { .bm-card img, .bm-name::after { transition: none; } .bm-card:hover img { scale: 1; } }
      `}</style>

      <main className="bg-black pb-16 text-white md:pb-24">
        {/* ═════ HERO: one photo edge to edge, the title in a black corner that opens into the page ═════ */}
        <section className="relative pt-[72px] md:pt-0">
          <img src={HERO} alt="Models in gold and ivory on the Bharat Designer Show stage" className="aspect-[3/2] w-full object-cover object-[50%_35%] md:aspect-auto md:h-[80svh] md:min-h-[460px]" />
          <div className="relative -mt-12 w-fit bg-black pl-4 pr-7 pt-6 md:-mt-[8.5rem] md:pl-10 md:pr-14 md:pt-9 lg:pl-16">
            <h1 className="text-[2.7rem] font-bold leading-[0.95] tracking-tighter md:text-7xl lg:text-8xl">
              Backstage
              <br />
              <span className="text-[#f5d35e]">Managers</span>
            </h1>
          </div>
        </section>

        {/* ═════ THE TWO MANAGERS: boxes of exactly the same size ═════ */}
        <section className="mt-6 grid gap-9 px-4 md:mt-8 md:gap-12 md:px-10 lg:mt-14 lg:grid-cols-[1fr_1.9fr] lg:gap-16 lg:px-16">
          <p className="max-w-sm text-lg leading-relaxed text-white/80 md:text-xl">They run everything behind the curtain, so every model walks out on time.</p>
          <ul className="grid max-w-[1040px] grid-cols-2 gap-3 md:gap-7">
            {managers.map((m) => (
              <li key={m.name} className="bm-card">
                <div className="aspect-[4/5] overflow-hidden bg-[#111]">
                  <img src={m.image} alt={`${m.name}, backstage manager`} loading="lazy" className="h-full w-full object-cover" style={{ objectPosition: m.focus, transform: `scale(${m.zoom})`, transformOrigin: m.focus }} />
                </div>
                <h2 className="bm-name mt-4 text-xl font-bold leading-tight tracking-tight md:mt-5 md:text-3xl">{m.name}</h2>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}

export default BackstageManagersPage;