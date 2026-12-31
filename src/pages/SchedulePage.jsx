import React from 'react';
import Meta from '../components/Meta.jsx';

const HERO_PHOTO = '/film/film10.JPG'; // the slanted photo: any photo from the public folder
const REGISTER_URL = '/registration';
const INSTAGRAM = 'https://www.instagram.com/bharat_designer_show/';

/* ═══════════════════════════════ THE UPCOMING SHOW ═══════════════════════════════
   When the dates are confirmed, write them in `dates` and the page changes by itself:
     dates: ['2027-04-09', '2027-04-10', '2027-04-11'] */
const show = {
  name: 'Season 4',
  place: 'New Delhi',
  month: 'April',
  dates: [],
};

/* The timings of each day. Hidden until there is at least one day here. Example of one day:
     { date: '2027-04-09', items: [
       { time: '4:00 PM', name: 'Guests arrive' },
       { time: '5:00 PM', name: 'Opening show', by: 'Designer name' },
     ] }, */
const programme = [];

const part = (iso, options) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { timeZone: 'UTC', ...options });

/* the short facts under the title */
const facts = [
  { label: 'Month', value: show.dates.length ? part(show.dates[0], { month: 'long', year: 'numeric' }) : show.month },
  { label: 'Dates', value: show.dates.length ? [...new Set([show.dates[0], show.dates[show.dates.length - 1]])].map((d) => part(d, { day: 'numeric' })).join('–') : 'To be announced' },
];

function SchedulePage() {
  return (
    <>
      <Meta title="Schedule | Bharat Designer Show" description="Upcoming show: Bharat Designer Show Season 4 in New Delhi, April. Designer registrations are open." />

      <style>{`
        .sc-gold-bg { background-image: linear-gradient(115deg, #8a5c10 0%, #b98320 22%, #f3d568 50%, #c99824 76%, #8f6212 100%); }
        .sc-gold-text { background-image: linear-gradient(115deg, #b07c1c 0%, #f3d568 48%, #c59320 100%); -webkit-background-clip: text; background-clip: text; color: transparent; }
        /* the same hero as the contact page: the photo opens once, with a thin golden edge along its slant */
        @keyframes sc-in { from { opacity: 0; transform: translateY(22px); } to { opacity: 1; transform: none; } }
        @keyframes sc-img { from { transform: scale(1.12); } to { transform: none; } }
        .sc-in > * { animation: sc-in 1s cubic-bezier(.16,1,.3,1) both; }
        .sc-in > :nth-child(2) { animation-delay: .1s; }
        .sc-in > :nth-child(3) { animation-delay: .2s; }
        .sc-in > :nth-child(4) { animation-delay: .3s; }
        .sc-photo img { animation: sc-img 2s cubic-bezier(.16,1,.3,1) both; }
        .sc-edge { display: none; }
        @media (min-width: 1024px) {
          @keyframes sc-open { from { clip-path: polygon(100% 0, 100% 0, 100% 100%, 100% 100%); } to { clip-path: polygon(16% 0, 100% 0, 100% 100%, 0 100%); } }
          @keyframes sc-line { from { opacity: 0; } to { opacity: 1; } }
          .sc-photo { clip-path: polygon(16% 0, 100% 0, 100% 100%, 0 100%); animation: sc-open 1.4s cubic-bezier(.77,0,.18,1) both; }
          .sc-edge { display: block; position: absolute; inset: 0 0 0 auto; width: 54%; pointer-events: none; animation: sc-line .8s 1.2s both;
            background: linear-gradient(180deg, #8a5c10, #f3d568 50%, #8f6212); clip-path: polygon(calc(16% - 3px) 0, 16% 0, 0 100%, -3px 100%); }
        }
        @media (prefers-reduced-motion: reduce) { .sc-in > *, .sc-photo, .sc-photo img, .sc-edge { animation: none; } }
      `}</style>

      <main className="bg-black text-white">
        {/* ═════ HERO: the upcoming show on black, a slanted photo running to the edge of the screen ═════ */}
        <section className="relative overflow-hidden lg:h-[min(100svh,860px)] lg:min-h-[600px]">
          <div className="relative z-10 mx-auto flex h-full max-w-[1400px] items-center px-5 pb-12 pt-32 md:px-10 lg:pb-10 lg:pt-28">
            <div className="sc-in w-full lg:max-w-[44%]">
              <p className="text-base text-[#f5d35e] md:text-lg">Upcoming show</p>
              <h1 className="bds-d mt-3 whitespace-nowrap text-[2.75rem] uppercase leading-none sm:text-6xl md:mt-4 xl:text-7xl">
                {show.name}
                <span className="sc-gold-text mt-1 block w-fit">{show.place}</span>
              </h1>
              <dl className="mt-8 flex gap-8 md:mt-10 md:gap-12">
                {facts.map((f, i) => (
                  <div key={f.label} className={i ? 'border-l border-white/25 pl-8 md:pl-12' : ''}>
                    <dt className="text-sm font-light text-white/70">{f.label}</dt>
                    <dd className="bds-d mt-1.5 text-lg leading-tight md:text-2xl">{f.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-9 flex flex-wrap gap-3 md:mt-11">
                <a href={REGISTER_URL} className="sc-gold-bg rounded-full px-7 py-3.5 text-sm font-medium text-black transition hover:brightness-110">
                  Register now
                </a>
                <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="rounded-full border border-[#c99824]/70 px-7 py-3.5 text-sm font-medium text-[#f5d35e] transition hover:bg-[#c99824]/20">
                  Follow on Instagram
                </a>
              </div>
            </div>
          </div>
          <div className="sc-photo relative h-[58svh] overflow-hidden bg-[#111] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[54%]">
            <img src={HERO_PHOTO} alt="Two models in red and purple lehengas on the Bharat Designer Show runway" className="h-full w-full object-cover object-[62%_50%]" />
          </div>
          <span className="sc-edge" aria-hidden="true" />
        </section>

        {/* ═════ TIMINGS: shows by itself once `programme` has a day in it ═════ */}
        {programme.length ? (
            <section aria-label="Timings" className="mx-auto grid max-w-[1400px] gap-x-14 gap-y-12 px-5 py-16 md:px-10 md:py-24 lg:grid-cols-2">
              {programme.map((day, i) => (
                <div key={day.date}>
                  <h3 className="bds-d flex items-baseline justify-between border-b border-[#c99824]/60 pb-3 text-xl md:text-2xl">
                    Day {i + 1}
                    <span className="text-sm font-light text-white/75 md:text-base">{part(day.date, { weekday: 'long', day: 'numeric', month: 'long' })}</span>
                  </h3>
                  <ul>
                    {day.items.map((it) => (
                      <li key={`${it.time}-${it.name}`} className="grid grid-cols-[84px_1fr] gap-4 border-b border-white/15 py-4 text-sm md:grid-cols-[110px_1fr] md:text-base">
                        <span className="text-[#f5d35e]">{it.time}</span>
                        <span>
                          {it.name}
                          {it.by ? <span className="block font-light text-white/75">{it.by}</span> : null}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
        ) : null}
      </main>
    </>
  );
}

export default SchedulePage;