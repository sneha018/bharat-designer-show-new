import React from 'react';
import Meta from '../components/Meta.jsx';

/* the stylists: photos are in public/stylist
   focus: the part of the photo to keep in view (left-right, up-down)
   melt:  true lets a dark photo fade into the black page; false keeps a clean edge (better for a bright photo) */
const stylists = [
  { first: 'Ganesh', last: 'Vyas', image: '/stylist/ganesh.jpeg', focus: '50% 12%', melt: true },
  { first: 'Petula', last: '', image: '/stylist/Petula.jpeg', focus: '50% 15%', melt: true },
];

const full = (s) => `${s.first} ${s.last}`.trim();

function StylistsPage() {
  const root = React.useRef(null);

  /* each stylist comes in when the visitor reaches them */
  React.useEffect(() => {
    const els = [...root.current.querySelectorAll('[data-in]')];
    if (!('IntersectionObserver' in window)) {
      els.forEach((e) => e.classList.add('is-in'));
      return undefined;
    }
    const io = new IntersectionObserver(
      (list) =>
        list.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.25 },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <Meta title="Stylists | Bharat Designer Show" description={`Meet the stylists of Bharat Designer Show: ${stylists.map(full).join(' and ')}.`} />

      <style>{`
        /* the same golden as the home page; bds-d is the home page heading font */
        .st-gold { background-image: linear-gradient(115deg, #b07c1c 0%, #f3d568 48%, #c59320 100%); -webkit-background-clip: text; background-clip: text; color: transparent; }

        .st-one { position: relative; overflow: hidden; }
        .st-in { position: relative; max-width: 1400px; margin: 0 auto; }

        .st-photo { position: relative; opacity: 0; transition: opacity 1.4s; }
        .st-photo img { display: block; width: 100%; height: 100%; object-fit: cover; transform: scale(1.08); transition: transform 2s cubic-bezier(.16,1,.3,1); }
        .is-in .st-photo { opacity: 1; }
        .is-in .st-photo img { transform: none; }

        .st-mask { display: block; overflow: hidden; padding-bottom: .05em; }
        .st-mask > span { display: inline-block; transform: translateY(108%); transition: transform 1.2s .35s cubic-bezier(.16,1,.3,1); }
        .st-mask:nth-child(2) > span { transition-delay: .47s; }
        .is-in .st-mask > span { transform: none; }
        .st-line { display: block; height: 1px; transform: scaleX(0); transform-origin: left; background: linear-gradient(90deg, #f3d568, #b98320 60%, transparent); transition: transform 1.5s .7s cubic-bezier(.77,0,.18,1); }
        .is-in .st-line { transform: none; }
        .st-role { opacity: 0; transition: opacity 1s 1.1s; }
        .is-in .st-role { opacity: 1; }

        /* phone: the photo fades out at the bottom and the name stands on it */
        .st-photo { width: 100%; aspect-ratio: 4 / 5; -webkit-mask-image: linear-gradient(180deg, #000 62%, transparent 98%); mask-image: linear-gradient(180deg, #000 62%, transparent 98%); }
        .st-words { position: relative; margin-top: -15vw; padding: 0 20px 56px; }

        /* tablet and up: the photo on one side, the name reaching into it from the other */
        @media (min-width: 768px) {
          .st-in { height: clamp(500px, 50vw, 740px); }
          /* the photo runs all the way to the edge of the screen */
          .st-in { --edge: calc((100vw - min(100vw, 1400px)) / -2); }
          .st-photo { position: absolute; top: 0; bottom: 0; left: var(--edge); width: calc(50% - var(--edge)); height: 100%; aspect-ratio: auto; -webkit-mask-image: none; mask-image: none; }
          .st-photo.melt { -webkit-mask-image: linear-gradient(90deg, #000 58%, transparent 100%), linear-gradient(180deg, #000 72%, transparent 100%); mask-image: linear-gradient(90deg, #000 58%, transparent 100%), linear-gradient(180deg, #000 72%, transparent 100%); -webkit-mask-composite: source-in; mask-composite: intersect; }
          .st-words { position: absolute; left: 43%; right: 40px; bottom: 15%; margin: 0; padding: 0; }
          .st-flip .st-photo { left: auto; right: var(--edge); }
          .st-flip .st-photo.melt { -webkit-mask-image: linear-gradient(270deg, #000 58%, transparent 100%), linear-gradient(180deg, #000 72%, transparent 100%); mask-image: linear-gradient(270deg, #000 58%, transparent 100%), linear-gradient(180deg, #000 72%, transparent 100%); }
          .st-flip .st-words { left: 40px; right: 43%; }
        }
        @media (prefers-reduced-motion: reduce) {
          .st-photo, .st-photo img, .st-mask > span, .st-line, .st-role { opacity: 1; transform: none; transition: none; }
        }
      `}</style>

      <main ref={root} className="bg-black pt-20 text-white md:pt-24">
        <h1 className="bds-d px-5 pb-5 pt-6 text-center text-3xl uppercase leading-none md:pb-8 md:pt-8 md:text-5xl">
          The <span className="st-gold">stylists</span>
        </h1>

        {stylists.map((s, i) => (
          <section key={s.first} data-in="" className={`st-one ${i % 2 ? 'st-flip md:mt-10' : ''}`} aria-label={full(s)}>
            <div className="st-in">
              <div className={`st-photo ${s.melt ? 'melt' : ''}`}>
                <img src={s.image} alt={`${full(s)}, stylist at Bharat Designer Show`} style={{ objectPosition: s.focus }} />
              </div>
              <div className="st-words">
                <h2 className="bds-d text-[min(17vw,5rem)] uppercase leading-[.92] md:text-[min(8.6vw,8rem)]" aria-label={full(s)}>
                  <span className="st-mask" aria-hidden="true"><span className={s.last ? '' : 'st-gold'}>{s.first}</span></span>
                  {s.last && <span className="st-mask" aria-hidden="true"><span className="st-gold">{s.last}</span></span>}
                </h2>
                <span className="st-line mt-5 md:mt-7" aria-hidden="true" />
                <p className="st-role mt-3.5 text-base text-[#f3d568] md:mt-4 md:text-xl">Stylist, Bharat Designer Show</p>
              </div>
            </div>
          </section>
        ))}
      </main>
    </>
  );
}

export default StylistsPage;