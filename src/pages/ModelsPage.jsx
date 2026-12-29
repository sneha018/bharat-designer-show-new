import React from 'react';
import Meta from '../components/Meta.jsx';

/* the three runway photos at the top, from public/hero */
const HERO = [
  { src: '/hero/sb8.JPG', alt: 'Model in a black saree on the runway' },
  { src: '/hero/sc1.JPG', alt: 'Model in a cream and maroon sherwani on the runway' },
  { src: '/hero/sbb4.JPG', alt: 'Model in a hooded embroidered cape on the runway' },
];

/* ═════ MODELS ═════
   file  : photo inside public/models (spelling and .jpeg / .PNG must match the file)
   focus : the part of the photo to keep in view (left-right, up-down). A smaller second number shows more of the top.
   To add a model, copy one line and change it. */
const models = [
    { name: 'Iris', file: 'Iris.jpeg', focus: '50% 15%' },
  { name: 'Anchal Tomar', file: 'Anchal Tomar.jpeg', focus: '50% 15%' },
  { name: 'Greta Choudhary', file: 'Greta Choudhary.webp', focus: '50% 15%' },
  { name: 'Kavya Ahir', file: 'Kavya Ahir.jpeg', focus: '50% 15%' },
  { name: 'Mamta', file: 'Mamta.PNG', focus: '50% 15%' },
  { name: 'Nupur Roy', file: 'Nupur Roy.jpeg', focus: '50% 15%' },
  { name: 'Sanngeeta', file: 'Sanngeeta.jpeg', focus: '50% 15%' },
  { name: 'Yashika Sharma', file: 'Yashika sharma.jpeg', focus: '50% 15%' },
];

const wrap = 'mx-auto max-w-[1480px] px-4 md:px-10';

function ModelsPage() {
  return (
    <>
      <Meta title="Models | Bharat Designer Show" description="Meet the models who walk the Bharat Designer Show runway." />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&display=swap');
        .md-serif { font-family: "Cormorant Garamond", Georgia, serif; }
        /* the same golden as the logo, menu and footer */
        .md-gold { background-image: linear-gradient(115deg, #b07c1c 0%, #f3d568 48%, #c59320 100%); -webkit-background-clip: text; background-clip: text; color: transparent; padding-right: .06em; }
        .md-gold-bg { background-image: linear-gradient(115deg, #8a5c10 0%, #b98320 22%, #f3d568 50%, #c99824 76%, #8f6212 100%); }
        .md-line { width: 2.25rem; transition: width .5s cubic-bezier(.16,1,.3,1); }
        .md-card img { transition: scale .9s cubic-bezier(.16,1,.3,1); }
        .md-card:hover img { scale: 1.04; }
        .md-card:hover .md-line { width: 4.5rem; }
        @media (prefers-reduced-motion: reduce) { .md-card img, .md-line { transition: none; } .md-card:hover img { scale: 1; } }
      `}</style>

      <main className="bg-black pb-20 text-white md:pb-28">
        {/* ═════ HERO: the title beside three runway photos ═════ */}
        <section className={`${wrap} pt-28 md:pt-32`}>
          <div className="grid items-center gap-9 lg:grid-cols-[1fr_2.2fr] lg:gap-14">
            <div className="text-center lg:text-left">
              <h1 className="md-serif text-[3.5rem] font-medium leading-[.92] md:text-[5rem] lg:text-[clamp(4.6rem,7vw,7rem)]">
                Our <br className="hidden lg:block" />
                <span className="md-gold italic">Models</span>
              </h1>
              <p className="mx-auto mt-5 max-w-sm text-lg leading-relaxed text-white/85 md:mt-6 lg:mx-0">The faces who bring every collection to life on our runway.</p>
              <a href="/registration" className="md-gold-bg mt-7 inline-block rounded-full px-9 py-4 text-[15px] font-semibold text-black transition hover:brightness-110">
                Walk with us
              </a>
            </div>
            <div className="grid grid-cols-3 gap-2 md:gap-4">
              {HERO.map((p) => (
                <div key={p.src} className="aspect-[2/3] overflow-hidden bg-[#111]">
                  <img src={p.src} alt={p.alt} className="h-full w-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═════ THE MODELS: same size boxes, 4 in a row (2 on a phone) ═════ */}
        <section className={`${wrap} pt-20 md:pt-28`}>
          <h2 className="md-serif text-center text-[2.7rem] font-medium leading-[1.02] md:text-6xl lg:text-7xl">
            Meet the <span className="md-gold italic">faces</span>
          </h2>
          <ul className="mt-10 grid grid-cols-2 gap-x-3 gap-y-9 md:mt-14 md:gap-x-5 md:gap-y-14 lg:grid-cols-4">
            {models.map((m) => (
              <li key={m.file} className="md-card text-center">
                <div className="aspect-[3/4] overflow-hidden bg-[#111]">
                  <img
                    src={`/models/${encodeURIComponent(m.file)}`}
                    alt={m.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                    style={{ objectPosition: m.focus }}
                  />
                </div>
                <h3 className="md-serif mt-4 text-[1.55rem] font-semibold leading-tight md:mt-5 md:text-3xl">{m.name}</h3>
                <span className="md-line md-gold-bg mx-auto mt-3 block h-[2px]" aria-hidden="true" />
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}

export default ModelsPage;