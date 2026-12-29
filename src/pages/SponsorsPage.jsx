import React from 'react';
import Meta from '../components/Meta.jsx';

/* the wide photo at the top, from public/hero */
const HERO = '/hero/s39.JPG';

/* ═══════════════════════════════ SPONSORS ═══════════════════════════════
   Names and partner types are taken from the official Season 2 and Season 3 posters.
   logo : file inside public/sponsors   (no logo = the name is written in the box)
   box  : colour of the box, the same as the logo's own background
   link : official website (optional)
   To add a sponsor, copy one line and change it. */

const leads = [
  { name: 'Bikaji', role: 'Title Partner', logo: 'bikaji.png', box: '#ffffff', link: 'https://www.bikaji.com' },
  { name: 'Radio Rabbit Entertainment', role: 'Presenting Partner', logo: 'radio-rabbit.png', box: '#ffffff' },
];

const season3 = [
  { name: 'Anandi Magic World', role: 'Powered Partner', logo: 'anandi-magic-world.png', box: '#ffffff', link: 'https://anandimagicworld.com' },
  { name: 'Affinity Education', role: 'Co-Powered Partner', logo: 'affinity-education.png', box: '#fdfdfe' },
  { name: 'Fusion Cars', role: 'Luxury Autosports Partner', logo: 'fusion-cars.png', box: '#0a0202' },
  { name: 'Chandi Wali', role: 'Jewellery Partner', logo: 'chandi-wali.png', box: '#fde9d6' },
  { name: 'UK International London Beauty School', role: 'Makeup Partner', logo: 'uk-international.png', box: '#ffffff', link: 'https://www.uk-international.com' },
  { name: 'The Glenwright', role: 'Celebration Partner', logo: 'the-glenwright.png', box: '#13322d' },
  { name: 'Khazani Women’s Vocational Institute', role: 'Education Partner', logo: 'khazani.png', box: '#da232e' },
  { name: 'I Luxe A&A', role: 'Skincare Partner', logo: 'i-luxe.png', box: '#fcfdfc' },
  { name: 'Happy Cones', role: 'Frozen Dessert Partner', logo: 'happy-cones.png', box: '#fdfdf8' },
  { name: 'Aquora', role: 'Hydration Partner', logo: 'aquora.png', box: '#fdfefe' },
  { name: 'Evident', role: 'Event Partner', logo: 'evident.png', box: '#0c0907' },
  { name: 'Ram Metals', role: 'Event Partner', logo: 'ram-metals.png', box: '#020101' },
  { name: 'The Social Loop', role: 'Marketing Partner', logo: 'the-social-loop.png', box: '#061532' },
  { name: 'Black Pearl', role: 'Talent Partner', box: '#ffffff' },
  { name: 'Abhishek Narayan', role: 'Supporting Partner', logo: 'abhishek-narayan.jpg', box: '#e4d3b5', photo: true },
];

const season2 = [
  { name: 'Bikaji', role: 'Partner', logo: 'bikaji.png', box: '#ffffff', link: 'https://www.bikaji.com' },
  { name: 'Dreamz Production House', role: 'Organised by', logo: 'dreamz.png', box: '#ffffff' },
  { name: 'Fusion Cars', role: 'Travel Partner', logo: 'fusion-cars.png', box: '#0a0202' },
  { name: 'KD', role: 'Makeup Partner', logo: 'kd-makeup.png', box: '#221e1f' },
  { name: 'Skin Plus', role: 'Beauty Products Partner', logo: 'skin-plus.png', box: '#9e377c' },
  { name: 'Muscle & Strength India', role: 'Supplement Partner', logo: 'muscle-strength.png', box: '#ffffff' },
  { name: 'Gaurav Sharma Productions', role: 'Photography & Videography', logo: 'gaurav-sharma.png', box: '#040103' },
  { name: 'Aagaaz Events', role: 'Associate Partner', logo: 'aagaaz-events.png', box: '#050302' },
  { name: 'Manu Bhoomi', role: 'Associate Partner', logo: 'manu-bhoomi.png', box: '#ffffff' },
  { name: 'JP Brothers Group', role: 'Associate Partner', logo: 'jp-brothers.png', box: '#144471' },
  { name: 'Evident', role: 'Associate Partner', logo: 'evident.png', box: '#0c0907' },
  { name: 'Ram Metals', role: 'Associate Partner', logo: 'ram-metals.png', box: '#020101' },
];

/* ═══════════════════════════════ PIECES ═══════════════════════════════ */

const wrap = 'mx-auto max-w-[1400px] px-4 md:px-10';
const heading = 'sp-serif text-[2.7rem] font-medium leading-[1.02] md:text-6xl lg:text-7xl';

/* one sponsor: a box with the logo, the name and the partner type under it */
function Sponsor({ item, big = false, className = '' }) {
  const Tag = item.link ? 'a' : 'div';
  const linkProps = item.link ? { href: item.link, target: '_blank', rel: 'noopener noreferrer' } : {};
  return (
    <Tag {...linkProps} className={`sp-item block text-center ${className}`}>
      <div className={`sp-box relative overflow-hidden ${big ? 'aspect-[16/9]' : 'aspect-[4/3]'}`} style={{ backgroundColor: item.box }}>
        {item.photo && <img src={`/sponsors/${item.logo}`} alt={item.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />}
        {item.logo && !item.photo && (
          <img src={`/sponsors/${item.logo}`} alt={`${item.name} logo`} loading="lazy" className="absolute left-[12%] top-[13%] h-[74%] w-[76%] object-contain" />
        )}
        {!item.logo && (
          <span className="sp-serif absolute inset-0 flex items-center justify-center px-4 text-3xl font-semibold leading-none text-black lg:text-4xl">{item.name}</span>
        )}
      </div>
      <p className={`mt-4 font-medium leading-snug text-white ${big ? 'text-xl md:text-2xl' : 'text-[15px] md:text-base'}`}>{item.name}</p>
      <p className={`sp-gold mt-1 leading-snug ${big ? 'text-base md:text-lg' : 'text-sm'}`}>{item.role}</p>
    </Tag>
  );
}

/* ═══════════════════════════════ PAGE ═══════════════════════════════ */

function SponsorsPage() {
  return (
    <>
      <Meta
        title="Sponsors | Bharat Designer Show"
        description="The sponsors and partners of Bharat Designer Show, Season 3 in New Delhi and Season 2 in Noida Film City."
      />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&display=swap');
        .sp-serif { font-family: "Cormorant Garamond", Georgia, serif; }
        /* the same golden as the logo, menu and footer */
        .sp-gold { background-image: linear-gradient(115deg, #b07c1c 0%, #f3d568 48%, #c59320 100%); -webkit-background-clip: text; background-clip: text; color: transparent; padding-right: .06em; }
        .sp-gold-bg { background-image: linear-gradient(115deg, #8a5c10 0%, #b98320 22%, #f3d568 50%, #c99824 76%, #8f6212 100%); }
        .sp-box { box-shadow: 0 0 0 1px rgba(201, 152, 36, .45); }
        .sp-box img { transition: scale .7s cubic-bezier(.16,1,.3,1); }
        .sp-item:hover .sp-box img { scale: 1.05; }
        @media (prefers-reduced-motion: reduce) { .sp-box img { transition: none; } .sp-item:hover .sp-box img { scale: 1; } }
      `}</style>

      <main className="bg-black pb-20 text-white md:pb-28">
        {/* ═════ HERO: the words, then one wide photo ═════ */}
        <section className={`${wrap} pt-28 md:pt-32`}>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-12">
            <h1 className="sp-serif text-[3.3rem] font-medium leading-[.95] md:text-[4.4rem] lg:text-[clamp(5rem,7vw,7rem)]">
              Our <span className="sp-gold italic">Sponsors</span>
            </h1>
            <p className="max-w-md text-lg leading-relaxed text-white/85 md:pb-2">The brands that stand with our designers and make every season possible.</p>
          </div>
          <div className="mt-8 aspect-[4/3] overflow-hidden bg-[#111] md:mt-10 md:aspect-[2/1]">
            <img src={HERO} alt="Five models in gold and silver outfits on the Bharat Designer Show runway" className="h-full w-full object-cover object-[50%_72%]" />
          </div>
        </section>

        {/* ═════ SEASON 3 ═════ */}
        <section className={`${wrap} pt-20 md:pt-28`}>
          <h2 className={`${heading} text-center`}>
            Season <span className="sp-gold italic">3</span>
          </h2>
          <p className="mt-3 text-center text-lg text-white/75">New Delhi, October 2026</p>

          <div className="mx-auto mt-10 grid max-w-[1000px] gap-10 sm:grid-cols-2 sm:gap-6 md:mt-14 md:gap-8">
            {leads.map((s) => (
              <Sponsor key={s.name} item={s} big />
            ))}
          </div>

          <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-9 md:mt-16 md:grid-cols-3 md:gap-x-6 md:gap-y-12 lg:grid-cols-5">
            {season3.map((s) => (
              <Sponsor
                key={s.name}
                item={s}
                /* 15 boxes: on a phone the last one sits in the middle */
                className="last:col-span-2 last:mx-auto last:w-[calc(50%_-_8px)] md:last:col-span-1 md:last:mx-0 md:last:w-auto"
              />
            ))}
          </div>
        </section>

        {/* ═════ SEASON 2 ═════ */}
        <section className={`${wrap} pt-24 md:pt-32`}>
          <h2 className={`${heading} text-center`}>
            Season <span className="sp-gold italic">2</span>
          </h2>
          <p className="mt-3 text-center text-lg text-white/75">Noida Film City, October 2025</p>
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-9 md:mt-14 md:grid-cols-3 md:gap-x-6 md:gap-y-12 lg:grid-cols-6">
            {season2.map((s) => (
              <Sponsor key={s.name} item={s} />
            ))}
          </div>
        </section>

        {/* ═════ PARTNER WITH US ═════ */}
        <section className={`${wrap} pt-24 text-center md:pt-32`}>
          <h2 className={heading}>
            Partner with <span className="sp-gold italic">us</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-lg leading-relaxed text-white/85">The next season is in New Delhi, April. Bring your brand to the runway.</p>
          <a href="/contact" className="sp-gold-bg mt-8 inline-block rounded-full px-9 py-4 text-[15px] font-semibold text-black transition hover:brightness-110">
            Become a sponsor
          </a>
        </section>
      </main>
    </>
  );
}

export default SponsorsPage;