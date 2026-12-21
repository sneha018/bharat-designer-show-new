import React from "react";
import Meta from "../components/Meta.jsx";

const backstageManagers = [
  {
    name: "Manager Name",
    role: "Show Flow",
    description:
      "Coordinating backstage timing and helping each runway segment stay on schedule.",
    image: "/images/backstage-managers/manager-1.jpg",
  },
  {
    name: "Manager Name",
    role: "Designer & Look Coordination",
    description:
      "Keeping collections, looks, and designer requirements organized backstage.",
    image: "/images/backstage-managers/manager-2.jpg",
  },
  {
    name: "Manager Name",
    role: "Dressing & Changeovers",
    description:
      "Supporting quick changes and smooth transitions between runway looks.",
    image: "/images/backstage-managers/manager-3.jpg",
  },
];

function useContinuousScrollMotion() {
  const pageRef = React.useRef(null);
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = null;

    const updateMotion = () => {
      const vh = window.innerHeight || 1;
      const docHeight = document.documentElement.scrollHeight - vh;
      const scrollY = window.scrollY;

      setProgress(
        docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0
      );

      const items = document.querySelectorAll("[data-scroll-item]");
      items.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const speed = parseFloat(el.getAttribute("data-speed") || "0.06");
        const axis = el.getAttribute("data-axis") || "y";
        const centerOffset = rect.top + rect.height * 0.5 - vh * 0.5;
        const clamped = Math.max(-vh, Math.min(vh, centerOffset));
        const shift = -clamped * speed;

        if (axis === "x") {
          el.style.transform = `translate3d(${shift.toFixed(1)}px, 0, 0)`;
        } else {
          el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
        }
      });

      rafId = null;
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateMotion);
      }
    };

    updateMotion();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return { pageRef, progress };
}

export default function BackstageManagersPage() {
  const { pageRef, progress } = useContinuousScrollMotion();

  return (
    <>
      <Meta
        title="Backstage Managers | Bharat Designer Show"
        description="Meet the team coordinating show flow, designer collections, and backstage preparations at Bharat Designer Show."
      />

      <style>{`
        .bds-gold-bg {
          background-image: linear-gradient(115deg, #6e470b 0%, #9e6b14 22%, #f5d35e 48%, #c99824 72%, #7d520d 100%);
        }
        .bds-gold-text {
          background-image: linear-gradient(115deg, #9c6a13 0%, #f7dc72 48%, #c59320 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        .bds-gold-border {
          border-color: rgba(217, 167, 56, 0.45);
        }

        [data-scroll-item] {
          transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1);
          will-change: transform;
        }

        @media (prefers-reduced-motion: reduce) {
          [data-scroll-item] { transform: none !important; transition: none !important; }
        }
      `}</style>

      {/* Top Scroll Progress Line */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] bg-white/10">
        <div
          className="bds-gold-bg h-full transition-[width] duration-100 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <main ref={pageRef} className="min-h-screen bg-black text-white">
        <section className="relative flex min-h-[58vh] items-end overflow-hidden px-5 pb-12 pt-28 sm:px-10 md:min-h-[68vh] md:px-16 md:pb-16">
          <img
            src="/images/backstage-managers/backstage-banner.jpg"
            alt="Backstage preparations before a fashion show"
            className="absolute inset-0 h-full w-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

          <div
            data-scroll-item
            data-speed="0.05"
            className="relative z-10 mx-auto w-full max-w-7xl"
          >
            <p className="bds-gold-text mb-5 text-[10px] font-semibold uppercase tracking-[0.4em]">
              Bharat Designer Show / Team
            </p>
            <h1 className="text-5xl font-bold uppercase leading-[0.9] sm:text-7xl md:text-8xl">
              Behind
              <br />
              <span className="bds-gold-text font-light italic">
                the scenes
              </span>
            </h1>
            <p className="mt-5 max-w-md text-sm leading-6 text-white/65">
              Meet the people keeping every backstage detail moving before the
              lights come up.
            </p>
          </div>
        </section>

        <section className="border-b border-white/10 px-5 py-12 sm:px-10 md:px-16 md:py-16">
          <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 md:items-end">
            <div data-scroll-item data-speed="0.04">
              <p className="bds-gold-text mb-3 text-[10px] font-semibold uppercase tracking-[0.4em]">
                Precision in motion
              </p>
              <h2 className="text-3xl font-bold uppercase tracking-tight sm:text-5xl">
                Every moment, in sync
              </h2>
            </div>
            <p
              data-scroll-item
              data-speed="-0.04"
              className="max-w-lg text-sm leading-7 text-white/55 md:justify-self-end"
            >
              From show flow to quick changes, our backstage team works with
              models and designers to help each collection make its runway
              entrance on time.
            </p>
          </div>
        </section>

        <section className="px-5 py-14 sm:px-10 md:px-16 md:py-20">
          <div className="mx-auto max-w-7xl">
            <div
              data-scroll-item
              data-speed="0.03"
              className="mb-8 flex items-end justify-between border-b border-white/15 pb-5"
            >
              <div>
                <p className="bds-gold-text mb-3 text-[10px] font-semibold uppercase tracking-[0.4em]">
                  The crew
                </p>
                <h2 className="text-3xl font-bold uppercase sm:text-5xl">
                  Backstage team
                </h2>
              </div>
              <span className="bds-gold-text text-xs">
                {String(backstageManagers.length).padStart(2, "0")} Team members
              </span>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {backstageManagers.map((manager, index) => (
                <article
                  key={`${manager.role}-${index}`}
                  data-scroll-item
                  data-speed={index % 2 === 0 ? "0.04" : "-0.04"}
                  className="bds-gold-border group border bg-[#0a0a0a]"
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-zinc-900">
                    <img
                      src={manager.image}
                      alt={`${manager.name}, ${manager.role}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <span className="bds-gold-text absolute bottom-4 left-4 text-xs uppercase tracking-[0.25em]">
                      0{index + 1}
                    </span>
                  </div>

                  <div className="p-5">
                    <p className="bds-gold-text text-[10px] font-semibold uppercase tracking-[0.3em]">
                      {manager.role}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold uppercase">
                      {manager.name}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-white/55">
                      {manager.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/10 bg-[#0a0a0a] px-5 py-14 text-center sm:px-10 md:px-16">
          <div data-scroll-item data-speed="0.04">
            <p className="bds-gold-text text-[10px] font-semibold uppercase tracking-[0.35em]">
              Show enquiries
            </p>
            <h2 className="mt-3 text-2xl font-semibold uppercase sm:text-3xl">
              Let’s bring the show together
            </h2>
            <a
              href="/contact"
              className="bds-gold-bg mt-6 inline-block px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-black transition hover:brightness-110"
            >
              Contact us <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
      </main>
    </>
  );
}