import React from 'react';
import Meta from '../components/Meta.jsx';

const HERO = '/film/film3.JPG'; // the wide photo at the top: any wide photo from the public folder

/* ═══════════════════════════════ DESIGNERS ═══════════════════════════════
   `file` is the photo in public/designers, `name` is what shows on the page.
   To add one: put the photo in that folder and copy a line.
   If a face is cut or too small, add these to that line:
     focus: '50% 10%'  (a smaller second number shows more of the top)
     zoom: 1.6         (brings this person closer) */
const designers = [
  { name: 'AAFT', file: 'aaft.JPG' },
  { name: 'Ashfaque Ahmad', file: 'ashfaq ahmed.JPG' },
  { name: 'Aslam Khan', file: 'aslam khan.JPG' },
  { name: 'Bharti Mittal', file: 'bharti mittal.JPG' },
  { name: 'Daga Label, Garvit Arora', file: 'daga label gravit.JPG' },
  { name: 'Harshita Dhanawat', file: 'harshitha.JPG' },
  { name: 'Karma Code', file: 'karma code.JPG' },
  { name: 'Khazani', file: 'khazani.JPG' },
  { name: 'Manisha Soni', file: 'manisha soni.JPG' },
  { name: 'Nitin Singh', file: 'nithin singh.JPG' },
  { name: 'Pallavi Jaipur', file: 'pallavi jaipur.JPG' },
  { name: 'Rajdeep Ranawat', file: 'rajdeep ranawat.JPG' },
  { name: 'Ramesh Dembla', file: 'ramesh dembla.JPG' },
  { name: 'Tina Ranka', file: 'tina ranka.JPG' },
];

/* how close every photo is zoomed in: 1 is the full photo, 1.6 is closer. `zoom` on a line above overrides it. */
const ZOOM = 1.35;

function DesignersPage() {
  return (
    <>
      <Meta title="Designers | Bharat Designer Show" description="The designers and labels who have shown their collections at Bharat Designer Show." />

      <style>{`
        .ds-card img { transition: scale .8s cubic-bezier(.16,1,.3,1); }
        .ds-card:hover img { scale: 1.05; }
        .ds-name::after { content: ''; display: block; width: 28px; height: 2px; margin: 12px auto 0; background: #f5d35e; transition: width .5s cubic-bezier(.16,1,.3,1); }
        .ds-card:hover .ds-name::after { width: 84px; }
        @media (prefers-reduced-motion: reduce) { .ds-card img, .ds-name::after { transition: none; } .ds-card:hover img { scale: 1; } }
      `}</style>

      <main className="min-h-screen bg-black pb-20 text-white md:pb-28">
        {/* ═════ HERO: one bright photo edge to edge, the title in a black tab that opens into the page ═════ */}
        <section className="relative pt-[72px] md:pt-0">
          <img src={HERO} alt="Seven models in yellow and gold on the Bharat Designer Show runway" className="aspect-[3/2] w-full object-cover object-[50%_15%] md:aspect-auto md:h-[78svh] md:min-h-[440px]" />
          <div className="relative mx-auto -mt-9 w-fit bg-black px-7 pt-5 text-center md:-mt-[4.6rem] md:px-16 md:pt-8">
            <h1 className="whitespace-nowrap text-[2.5rem] font-bold leading-none tracking-tight md:text-7xl">
              Our <span className="text-[#f5d35e]">Designers</span>
            </h1>
          </div>
        </section>

        {/* every row is the same: three boxes of one size (two on phones), the name centred below */}
        <ul className="mx-auto mt-12 flex max-w-[1400px] flex-wrap justify-center gap-x-3 gap-y-9 px-4 md:mt-20 md:px-10 md:gap-x-8 md:gap-y-14 lg:gap-x-12 lg:gap-y-16">
          {designers.map((d) => (
            <li key={d.file} className="ds-card w-[calc((100%-0.75rem)/2)] md:w-[calc((100%-4rem)/3)] lg:w-[calc((100%-6rem)/3)]">
              <div className="aspect-[5/4] overflow-hidden bg-[#111]">
                <img
                  src={encodeURI(`/designers/${d.file}`)}
                  alt={d.name}
                  loading="lazy"
                  className="h-full w-full object-cover"
                  style={{ objectPosition: d.focus || '50% 18%', transform: `scale(${d.zoom || ZOOM})`, transformOrigin: d.focus || '50% 18%' }}
                />
              </div>
              <h2 className="ds-name mt-4 text-center text-[17px] font-bold leading-tight tracking-tight md:mt-5 md:text-xl lg:text-2xl">{d.name}</h2>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}

export default DesignersPage;