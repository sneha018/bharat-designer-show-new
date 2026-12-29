import React from 'react';
import Meta from '../components/Meta.jsx';
/* Imported (not "/src/..." strings) so the photos also work after `npm run build` */
import sharadPhoto from '../assets/images/members/sarth.jpg';
import directorSharad from '../assets/images/members/shard.jpg';
import directorAnubha from '../assets/images/members/anubala.jpg';
import directorAjay from '../assets/images/members/ajay (2).jpg';

/* the two photos at the top, from the public folder (tall photos fit best) */
const HERO_LEFT = '/hero/s310.JPG';
const HERO_RIGHT = '/hero/saa4.JPG';

/* ═══════════════════════════════ CONTENT ═══════════════════════════════
   Taken from the founder's answers about Bharat Designer Show and the earlier About page. */

const categories = [
  { name: 'Student Showcase', text: 'Fashion institutes and design colleges present their students’ collections.' },
  { name: 'Gen X Designers', text: 'A dedicated showcase for the next generation of creative designers.' },
  { name: 'Emerging Designers', text: 'Upcoming designers present their collections and build their identity.' },
  { name: 'Established Designers', text: 'Premium runway showcases for recognised, experienced designers.' },
  { name: 'Jewellery Designers', text: 'A dedicated space to present jewellery collections.' },
  { name: 'Accessory Designers', text: 'For designers of fashion accessories and lifestyle products.' },
];

/* `focus` is the part of the photo to keep in view (left-right, up-down) */
const offers = [
  { name: 'Designers', image: '/hero/IMG_6336.JPG', focus: '50% 20%', text: 'Runway showcases, exhibition stalls, brand collaborations and media visibility.' },
  { name: 'Models', image: '/hero/saa5.JPG', focus: '50% 22%', text: 'Runway experience, photos and videos for your portfolio, and no fee to take part.' },
  { name: 'Institutes', image: '/hero/season31.JPG', focus: '50% 32%', text: 'Student showcases, industry exposure and time with established designers.' },
  { name: 'Brands', image: '/hero/s3r2.JPG', focus: '50% 30%', text: 'Sponsorship, displays, activations and a direct line to a fashion audience.' },
];

const directors = [
  { name: 'Sharad Chaudhary', role: 'Founder', image: directorSharad },
  { name: 'Anubha Vashisht Chaudhary', role: 'Creative Director', image: directorAnubha },
  { name: 'Ajay Chaudhary', role: 'Director', image: directorAjay },
];

const seasons = [
  { name: 'Season 1', place: 'Noida Film City', when: 'January 2025' },
  { name: 'Season 2', place: 'Noida Film City', when: 'October 2025' },
  { name: 'Season 3', place: 'New Delhi', when: 'October 2026' },
  { name: 'Season 4', place: 'New Delhi', when: 'April, coming next', next: true },
];

/* ═══════════════════════════════ PAGE ═══════════════════════════════ */

const wrap = 'mx-auto max-w-[1400px] px-4 md:px-10';
const heading = 'ab-serif text-center text-[2.7rem] font-medium leading-[1.02] md:text-6xl lg:text-7xl';

function AboutPage() {
  return (
    <>
      <Meta
        title="About | Bharat Designer Show"
        description="Bharat Designer Show is an Indian fashion and lifestyle platform founded by Sharad Chaudhary, bringing designers, institutes, models and brands together on one stage."
      />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&display=swap');
        .ab-serif { font-family: "Cormorant Garamond", Georgia, serif; }
        /* the same golden as the logo, menu and footer */
        .ab-gold { background-image: linear-gradient(115deg, #b07c1c 0%, #f3d568 48%, #c59320 100%); -webkit-background-clip: text; background-clip: text; color: transparent; padding-right: .06em; }
        .ab-gold-bg { background-image: linear-gradient(115deg, #8a5c10 0%, #b98320 22%, #f3d568 50%, #c99824 76%, #8f6212 100%); }
        .ab-gold-line { border-color: rgba(201, 152, 36, .5); }
        .ab-card img { transition: scale .9s cubic-bezier(.16,1,.3,1); }
        .ab-card:hover img { scale: 1.05; }
        @keyframes ab-in { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
        .ab-in { animation: ab-in 1s cubic-bezier(.16,1,.3,1) both; }
        @media (prefers-reduced-motion: reduce) { .ab-card img { transition: none; } .ab-card:hover img { scale: 1; } .ab-in { animation: none; } }
      `}</style>

      <main className="bg-black pb-20 text-white md:pb-28">
        {/* ═════ HERO: the words between two photos ═════ */}
        <section className="mx-auto grid max-w-[1480px] grid-cols-2 items-center gap-x-3 gap-y-10 px-4 pt-28 md:grid-cols-[1fr_1.4fr_1fr] md:gap-x-8 md:px-10 md:pt-32 lg:gap-x-10">
          <div className="ab-in order-2 aspect-[2/3] overflow-hidden bg-[#111] md:order-1" style={{ animationDelay: '.15s' }}>
            <img src={HERO_LEFT} alt="Model in a red and gold lehenga on the runway" className="h-full w-full object-cover" />
          </div>
          <div className="ab-in order-1 col-span-2 text-center md:order-2 md:col-span-1">
            <h1 className="ab-serif text-[3.3rem] font-medium leading-[.98] md:text-[3.4rem] lg:text-[clamp(4.2rem,6vw,6rem)]">
              About Bharat
              <br />
              <span className="ab-gold italic">Designer Show</span>
            </h1>
            <p className="mx-auto mt-5 max-w-lg text-lg leading-relaxed text-white/85 md:mt-7 lg:text-xl lg:leading-relaxed">
              An Indian fashion and lifestyle platform that brings designers, fashion institutes, models and brands together on one stage.
            </p>
            <a href="/registration" className="ab-gold-bg mt-8 inline-block rounded-full px-9 py-4 text-[15px] font-semibold text-black transition hover:brightness-110">
              Register now
            </a>
          </div>
          <div className="ab-in order-3 aspect-[2/3] overflow-hidden bg-[#111]" style={{ animationDelay: '.15s' }}>
            <img src={HERO_RIGHT} alt="Model in a golden dress on the runway" className="h-full w-full object-cover" />
          </div>
        </section>

        {/* ═════ WHY IT STARTED ═════ */}
        <section className="pt-24 md:pt-36">
          <div className="mx-auto grid max-w-[1400px] items-center gap-9 px-4 md:grid-cols-[1.15fr_1fr] md:gap-14 md:px-10 lg:gap-24">
            <div className="order-2 md:order-1">
              <h2 className="ab-serif text-[2.7rem] font-medium leading-[1.02] md:text-6xl lg:text-7xl">
                Why it <span className="ab-gold italic">started</span>
              </h2>
              <div className="mt-6 space-y-5 text-[17px] leading-relaxed text-white/85 md:mt-9 md:text-lg lg:text-xl lg:leading-relaxed">
                <p>
                  <strong className="font-semibold text-white">Sharad Chaudhary</strong> founded Bharat Designer Show on 11 January 2025. Upcoming designers had talent, but no easy way into the established fashion industry. He wanted to close that gap.
                </p>
                <p>So he built a platform where designers can show their collections, build an identity, meet the industry and grow a business.</p>
                <p>The show celebrates the craftsmanship, the people and the stories behind Indian fashion, both traditional and new.</p>
              </div>
            </div>
            <img src={sharadPhoto} alt="Sharad Chaudhary, founder of Bharat Designer Show" loading="lazy" className="order-1 aspect-[4/5] w-full object-cover object-top md:order-2" />
          </div>
        </section>

        {/* ═════ WHO IT IS FOR: one framed table, thin golden lines ═════ */}
        <section className="pt-24 md:pt-36">
          <div className={wrap}>
            <h2 className={heading}>
              A place for <span className="ab-gold italic">every designer</span>
            </h2>
            <ul className="ab-gold-line mt-9 grid grid-cols-2 border-l border-t md:mt-16 md:grid-cols-3">
              {categories.map((c) => (
                <li key={c.name} className="ab-gold-line border-b border-r px-3.5 py-7 text-center transition-colors duration-300 hover:bg-[#c99824]/15 md:px-8 md:py-14">
                  <h3 className="ab-serif text-[1.6rem] font-semibold leading-[1.05] md:text-[1.9rem] lg:text-[2.3rem]">{c.name}</h3>
                  <p className="mx-auto mt-2.5 max-w-[19rem] text-[15px] leading-snug text-white/80 lg:mt-3 lg:text-[17px] lg:leading-relaxed">{c.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ═════ WHAT EACH ONE GETS ═════ */}
        <section className="pt-24 md:pt-36">
          <div className={wrap}>
            <h2 className={heading}>
              More than <span className="ab-gold italic">a runway</span>
            </h2>
            <ul className="mt-9 grid grid-cols-2 gap-x-3 gap-y-10 md:mt-16 md:grid-cols-4 md:gap-x-6 lg:gap-x-8">
              {offers.map((o) => (
                <li key={o.name} className="ab-card text-center">
                  <div className="aspect-[4/5] overflow-hidden bg-[#111]">
                    <img src={o.image} alt="" loading="lazy" className="h-full w-full object-cover" style={{ objectPosition: o.focus }} />
                  </div>
                  <h3 className="ab-serif mt-5 text-[1.8rem] font-semibold leading-none lg:mt-6 lg:text-[2.3rem]">{o.name}</h3>
                  <p className="mt-2.5 text-[15px] leading-snug text-white/80 lg:mt-3 lg:text-[17px] lg:leading-relaxed">{o.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>



        {/* ═════ THE JOURNEY: a golden line through the seasons ═════ */}
        <section className="pt-24 md:pt-36">
          <div className={wrap}>
            <h2 className={heading}>
              The journey <span className="ab-gold italic">so far</span>
            </h2>
            <ol className="relative mx-auto mt-10 grid w-fit gap-8 md:mt-20 md:w-auto md:grid-cols-4 md:gap-0">
              <span className="ab-gold-bg absolute bottom-3 left-[7px] top-3 w-px md:bottom-auto md:left-[12.5%] md:right-[12.5%] md:top-[7px] md:h-px md:w-auto" aria-hidden="true" />
              {seasons.map((x) => (
                <li key={x.name} className="relative pl-9 md:pl-0 md:text-center">
                  <span className={`ab-gold-line absolute left-0 top-2.5 h-[15px] w-[15px] rounded-full border md:static md:mx-auto md:block ${x.next ? 'ab-gold-bg' : 'bg-black'}`} aria-hidden="true" />
                  <h3 className={`ab-serif text-[2.1rem] font-semibold leading-none md:mt-6 lg:text-[2.7rem] ${x.next ? 'ab-gold' : ''}`}>{x.name}</h3>
                  <p className="mt-2 text-base text-white/90 lg:text-xl">{x.place}</p>
                  <p className="text-[15px] text-white/70 lg:mt-1 lg:text-lg">{x.when}</p>
                </li>
              ))}
            </ol>
            <p className="ab-serif mx-auto mt-16 max-w-5xl text-center text-[1.8rem] font-medium italic leading-[1.2] [text-wrap:balance] md:mt-28 md:text-4xl lg:text-5xl">
              Next, we want to reach more cities across India, work with leading fashion institutes, and welcome designers from India and abroad.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}

export default AboutPage;