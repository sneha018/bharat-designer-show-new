import React from 'react';
import Meta from '../components/Meta.jsx';

/* the line-up around the title, left to right: tall photos of one model each, from public/hero.
   `h` is how high each one stands; the low ones in the middle leave room for the title */
const LINEUP = [
  { src: '/hero/saa5.JPG', h: 84 },
  { src: '/hero/s32.JPG', h: 67 },
  { src: '/hero/sa2.JPG', h: 49 },
  { src: '/hero/s35.JPG', h: 43 },
  { src: '/hero/230A1374.jpg', h: 49 },
  { src: '/hero/saa4.JPG', h: 67 },
  { src: '/hero/s44.JPG', h: 84 },
];

/* ═══════════════════════════════ PEOPLE ═══════════════════════════════
   Photos are in public/showdirecrors. `focus` is the point of the photo to keep in view, `zoom` brings a
   photo taken from far away closer, so all the faces look about the same size. `instagram` is optional: leave it '' to hide the link. */
const photo = (file) => encodeURI(`/showdirecrors/${file}`);

/* the first two files carry each other's names in the folder, so they are matched to the right person here */
const directors = [
  { name: 'Vahbiz Mehta', role: 'Show Director', image: photo('Syed Khizar Hussain.jpeg'), focus: '50% 0%', instagram: '' },
  { name: 'Syed Khizar Hussain', role: 'Show Director', image: photo('Vahbiz mehta.jpeg'), instagram: 'https://www.instagram.com/khizarhussainfashionchoreo/' },
  { name: 'Shamkhan', role: 'Show Director', image: photo('shamkhan.jpeg'), focus: '42% 30%', zoom: 1.45, instagram: '' },
];

const backstage = [
  { name: 'Masoom', role: 'Backstage Manager', image: photo('masoom.jpeg'), instagram: '' },
  { name: 'Vinu Mishra', role: 'Backstage Manager', image: photo('vinu.jpeg'), instagram: '' },
];

/* elements with data-reveal fade in once, the first time they are seen */
function useReveal() {
  React.useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      els.forEach((e) => e.setAttribute('data-in', ''));
      return undefined;
    }
    const io = new IntersectionObserver(
      (list) =>
        list.forEach((e) => {
          if (e.isIntersecting) {
            e.target.setAttribute('data-in', '');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.1 }
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
}

function Photo({ person, className = '' }) {
  const focus = person.focus || '50% 20%';
  return (
    <div className={`overflow-hidden bg-zinc-900 ${className}`}>
      <div className="h-full w-full transition-transform duration-1000 ease-out group-hover:scale-[1.04] motion-reduce:transition-none">
        <img
          src={person.image}
          alt={`${person.name}, ${person.role.toLowerCase()}`}
          loading="lazy"
          className="h-full w-full object-cover"
          style={{ objectPosition: focus, transformOrigin: focus, transform: person.zoom ? `scale(${person.zoom})` : undefined }}
        />
      </div>
    </div>
  );
}

function ShowDirectorsPage() {
  useReveal();

  return (
    <>
      <Meta
        title="Show Directors | Bharat Designer Show"
        description="The show directors of Bharat Designer Show: Vahbiz Mehta, Syed Khizar Hussain and Shamkhan, with backstage managers Masoom and Vinu Mishra."
      />

      <style>{`
        .sd-rv { opacity: 0; translate: 0 20px; transition: opacity .8s ease, translate .8s cubic-bezier(.16,1,.3,1); }
        .sd-rv[data-in] { opacity: 1; translate: 0 0; }

        /* hero line-up: photos rise one after another, from the middle outwards */
        @keyframes sd-stand { from { transform: translateY(104%); } to { transform: none; } }
        @keyframes sd-look { from { object-position: 50% 0%; } to { object-position: 50% 22%; } }
        .sd-stand { height: calc(var(--h) * 1%); animation: sd-stand 1.3s cubic-bezier(.16,1,.3,1) var(--d) both; }
        .sd-stand img { animation: sd-look 9s ease-in-out infinite alternate; transition: transform .8s cubic-bezier(.16,1,.3,1); }
        .sd-stand:hover img { transform: scale(1.05); }
        @media (max-width: 767px) { .sd-stand { height: calc((var(--h) - 43) * 1.1% + 54%); } }

        @media (prefers-reduced-motion: reduce) {
          .sd-rv { opacity: 1; translate: none; transition: none; }
          .sd-stand, .sd-stand img { animation: none; transition: none; }
        }
      `}</style>

      <main className="bg-black text-white">
        {/* ═════ HERO ═════ */}
        <section className="relative overflow-hidden md:h-[max(640px,min(100svh,62vw))]">
          <div className="relative z-10 mx-auto px-6 pt-32 text-center md:w-[41vw] md:px-0 md:pt-[clamp(104px,14svh,150px)]">
            <h1 className="text-[15vw] font-bold leading-[.98] tracking-tight md:text-[min(7.6vw,13svh)]">
              Show
              <br />
              <span className="text-[#e8be48]">Directors</span>
            </h1>
            <p className="mx-auto mt-4 max-w-sm text-base font-light leading-7 text-white/80">The people behind every walk.</p>
          </div>
          <div className="mt-10 flex h-[58svh] items-end gap-2 px-2 md:absolute md:inset-0 md:mt-0 md:h-full md:gap-3 md:px-3" aria-hidden="true">
            {LINEUP.map((p, i) => (
              <div
                key={p.src}
                className={`sd-stand flex-1 overflow-hidden bg-zinc-900 ${i === 0 || i === 6 ? 'hidden md:block' : ''}`}
                style={{ '--h': p.h, '--d': `${150 + Math.abs(i - 3) * 130}ms` }}
              >
                <img src={encodeURI(p.src)} alt="" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        </section>

        {/* ═════ DIRECTORS ═════ */}
        <section aria-labelledby="directors" className="bg-black px-4 pb-16 pt-16 md:px-12 md:pb-20 md:pt-24">
          <div className="mx-auto max-w-7xl">
            <h2 id="directors" className="text-center text-4xl font-bold leading-[1.05] tracking-tight text-white md:text-6xl">
              Meet the <span className="text-[#e8be48]">Directors</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-center text-base font-light leading-7 text-white/75 md:text-lg">They set the walk, the music and the light.</p>
            <ul className="mt-10 grid gap-x-5 gap-y-14 sm:grid-cols-3 md:mt-14 lg:gap-x-8">
              {directors.map((p, i) => (
                <li key={p.name} data-reveal="" className="sd-rv group" style={{ transitionDelay: `${i * 120}ms` }}>
                  <Photo person={p} className="aspect-[3/4]" />
                  {/* a gold line grows under the photo on hover */}
                  <span className="mt-6 block h-0.5 w-10 bg-[#e8be48] transition-[width] duration-700 ease-out group-hover:w-full motion-reduce:transition-none" aria-hidden="true" />
                  <h3 className="mt-5 text-2xl font-bold leading-tight tracking-tight lg:text-[2rem]">{p.name}</h3>
                  <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <p className="text-base text-white/70">{p.role}</p>
                    {p.instagram ? (
                      <a href={p.instagram} target="_blank" rel="noopener noreferrer" className="text-sm text-[#e8be48] underline-offset-4 hover:underline">
                        Instagram ↗
                      </a>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

    
      </main>
    </>
  );
}

export default ShowDirectorsPage;