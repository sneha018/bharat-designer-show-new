import React from 'react';
import Meta from '../components/Meta.jsx';

const HERO = '/gallery/gal27.JPG'; // the wide photo at the top: any wide photo from the public folder
const MODEL_FORM = '/contact?role=model'; // opens the contact form with "Model" already chosen

/* ═══════════════════════════════ THE MODEL MANAGERS ═══════════════════════════════
   Put the photos in public/showdirecrors and add one line for each person, for example:
     { name: 'Full Name', image: '/showdirecrors/photo.jpeg' },
   The photo boxes stay hidden until there is at least one person here.
   If a face is cut, add focus: '50% 10%' (a smaller second number shows more of the top). */
const managers = [];

/* what the team does, in the order it happens */
const work = [
  { title: 'Casting', text: 'Matching models with the designers they will walk for.' },
  { title: 'Fittings', text: 'Every look tried, checked and ready before the show.' },
  { title: 'Show day', text: 'Call times, line-up and the right walk at the right moment.' },
];

function ModelManagerPage() {
  return (
    <>
      <Meta title="Model Managers | Bharat Designer Show" description="The team that looks after the models of Bharat Designer Show, from casting to the runway." />

      <style>{`
        .mm-gold-bg { background-image: linear-gradient(115deg, #8a5c10 0%, #b98320 22%, #f3d568 50%, #c99824 76%, #8f6212 100%); }
        .mm-card img { transition: scale .8s cubic-bezier(.16,1,.3,1); }
        .mm-card:hover img { scale: 1.04; }
        .mm-name::after { content: ''; display: block; width: 28px; height: 2px; margin-top: 12px; background: #f5d35e; transition: width .5s cubic-bezier(.16,1,.3,1); }
        .mm-card:hover .mm-name::after { width: 84px; }
        @media (prefers-reduced-motion: reduce) { .mm-card img, .mm-name::after { transition: none; } .mm-card:hover img { scale: 1; } }
      `}</style>

      <main className="bg-black pb-16 text-white md:pb-24">
        {/* ═════ HERO: one photo edge to edge, the title in a black corner that opens into the page ═════ */}
        <section className="relative pt-[72px] md:pt-0">
          <img src={HERO} alt="Four models in navy floral outfits walking on the Bharat Designer Show runway" className="aspect-[3/2] w-full bg-[#111] object-cover object-[50%_15%] md:aspect-auto md:h-[80svh] md:min-h-[460px]" />
          <div className="relative -mt-12 w-fit bg-black pl-5 pr-7 pt-6 md:-mt-[7.5rem] md:pl-10 md:pr-14 md:pt-9">
            <h1 className="text-[2.7rem] font-bold leading-[0.95] tracking-tighter md:text-7xl">
              Model
              <br />
              <span className="text-[#f5d35e]">Managers</span>
            </h1>
          </div>
        </section>

        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <div className="mt-7 flex flex-col gap-7 md:mt-10 lg:flex-row lg:items-end lg:justify-between">
            <p className="max-w-xl text-lg leading-relaxed text-white/85 md:text-xl">They look after every model, from the first casting call to the last step on the runway.</p>
            <a href={MODEL_FORM} className="mm-gold-bg self-start rounded-full px-8 py-3.5 text-sm font-medium text-black transition hover:brightness-110 lg:self-auto">
              Join as a model
            </a>
          </div>

          {/* ═════ THE PEOPLE: boxes of exactly the same size ═════ */}
          {managers.length ? (
            <ul className="mt-12 grid grid-cols-2 gap-x-3 gap-y-9 md:mt-16 md:gap-x-7 lg:grid-cols-3">
              {managers.map((m) => (
                <li key={m.name} className="mm-card">
                  <div className="aspect-[4/5] overflow-hidden bg-[#111]">
                    <img src={encodeURI(m.image)} alt={`${m.name}, model manager`} loading="lazy" className="h-full w-full object-cover" style={{ objectPosition: m.focus || '50% 15%' }} />
                  </div>
                  <h2 className="mm-name mt-4 text-xl font-bold leading-tight tracking-tight md:mt-5 md:text-3xl">{m.name}</h2>
                </li>
              ))}
            </ul>
          ) : null}

          {/* ═════ THEIR WORK ═════ */}
          <ul className="mt-12 grid border-t border-[#c99824]/60 md:mt-16 md:grid-cols-3">
            {work.map((w, i) => (
              <li key={w.title} className={`border-b border-white/15 py-7 md:border-b-0 md:py-10 md:pr-8 ${i ? 'md:border-l md:pl-8 lg:pl-12' : ''}`}>
                <h2 className="text-2xl font-bold tracking-tight md:text-3xl">{w.title}</h2>
                <p className="mt-2.5 max-w-xs text-sm font-light leading-7 text-white/75 md:mt-3 md:text-base">{w.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </>
  );
}

export default ModelManagerPage;