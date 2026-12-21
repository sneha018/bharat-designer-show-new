import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import Meta from '../components/Meta.jsx';

const designersList = [
  {
    name: 'Designer Name',
    category: 'Couture Label',
    image: '/src/assets/images/designer-1.jpg',
  },
  {
    name: 'Label Name',
    category: 'Ethic Wear',
    image: '/src/assets/images/designer-2.jpg',
  },
  {
    name: 'Designer Name',
    category: 'Luxury Avant-Garde',
    image: '/src/assets/images/designer-3.jpg',
  },
  {
    name: 'Label Name',
    category: 'Modern Traditional',
    image: '/src/assets/images/designer-4.jpg',
  },
  {
    name: 'Designer Name',
    category: 'Contemporary Couture',
    image: '/src/assets/images/designer-5.jpg',
  },
  {
    name: 'Label Name',
    category: 'Luxury Fusion',
    image: '/src/assets/images/designer-6.jpg',
  },
  {
    name: 'Designer Name',
    category: 'Avant-Garde Studio',
    image: '/src/assets/images/designer-7.jpg',
  },
  {
    name: 'Label Name',
    category: 'Signature Line',
    image: '/src/assets/images/designer-8.jpg',
  },
];

function useContinuousScrollMotion() {
  const pageRef = React.useRef(null);
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = null;

    const updateMotion = () => {
      const vh = window.innerHeight || 1;
      const docHeight = document.documentElement.scrollHeight - vh;
      const scrollY = window.scrollY;

      setProgress(
        docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0
      );

      const items = document.querySelectorAll('[data-scroll-item]');
      items.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const speed = parseFloat(el.getAttribute('data-speed') || '0.06');
        const axis = el.getAttribute('data-axis') || 'y';
        const centerOffset = rect.top + rect.height * 0.5 - vh * 0.5;
        const clamped = Math.max(-vh, Math.min(vh, centerOffset));
        const shift = -clamped * speed;

        if (axis === 'x') {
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
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return { pageRef, progress };
}

function DesignersPage() {
  const containerRef = useRef(null);
  const { pageRef, progress } = useContinuousScrollMotion();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.page-title', {
        opacity: 0,
        y: 30,
        duration: 1,
        ease: 'power3.out',
        delay: 0.3,
      });
      gsap.from('.placeholder-text', {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: 'power3.out',
        delay: 0.6,
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const setRefs = (el) => {
    containerRef.current = el;
    pageRef.current = el;
  };

  return (
    <>
      <Meta
        title="Our Visionaries | Bharat Designer Show"
        description="Meet the celebrated designers showcasing at the Bharat Designer Show."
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

      <main ref={setRefs} className="min-h-screen bg-black text-white">
        {/* 🔥 HERO SECTION */}
        <section className="hero-section relative flex h-[80vh] w-full items-end overflow-hidden pb-20">
          <div className="absolute inset-0 z-0">
            <img
              src="/src/assets/images/banner/stylish-young-couple-sharing-joy-fashion-modern-studio-setting.jpg"
              alt="Designers Banner"
              className="h-full w-full object-cover opacity-100"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
          </div>

          <div
            data-scroll-item
            data-speed="0.05"
            className="container relative z-10 mx-auto px-6 md:px-12"
          >
            <div className="max-w-4xl">
              <h4 className="bds-gold-text mb-4 text-[10px] font-bold uppercase tracking-[0.8em]">
                Creative Visionaries
              </h4>

              <h1 className="page-title mb-4 text-5xl font-bold uppercase leading-none tracking-tighter md:text-8xl">
                OUR <br />
                <span
                  className="font-light italic text-transparent"
                  style={{ WebkitTextStroke: '1px #e8be48' }}
                >
                  DESIGNERS
                </span>
              </h1>
            </div>
          </div>
        </section>

        {/* --- 4. The Visionaries: Featured Designers --- */}
        <section className="border-t border-white/10 bg-black py-24 text-white">
          <div className="container mx-auto px-6 md:px-12">
            {/* Section Header */}
            <div
              data-scroll-item
              data-speed="0.04"
              className="mb-16 flex flex-col items-end justify-between gap-6 md:flex-row"
            >
              <div className="reveal-text">
                <h4 className="bds-gold-text mb-4 text-[10px] font-bold uppercase tracking-[0.6em]">
                  Masterminds
                </h4>
                <h2 className="text-4xl font-bold uppercase leading-none tracking-tighter md:text-6xl">
                  FEATURED <br />
                  <span
                    className="font-light italic text-transparent"
                    style={{ WebkitTextStroke: '1px #e8be48' }}
                  >
                    DESIGNERS
                  </span>
                </h2>
              </div>
              <p className="placeholder-text max-w-xs text-[10px] uppercase leading-relaxed tracking-widest text-white/60">
                Discover the creative souls who redefine the boundaries of Indian fashion through their visionary labels.
              </p>
            </div>

            {/* Designers Grid */}
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-8 lg:grid-cols-4">
              {designersList.map((designer, idx) => (
                <div
                  key={`${designer.category}-${idx}`}
                  data-scroll-item
                  data-speed={idx % 2 === 0 ? '0.04' : '-0.04'}
                  className="group cursor-pointer"
                >
                  <div className="bds-gold-border relative mb-4 aspect-[3/4] overflow-hidden border bg-zinc-900">
                    <img
                      src={designer.image}
                      alt={designer.name}
                      className="h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-110 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/45 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                      <span className="bds-gold-border border bg-black/60 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.3em] text-[#f5d35e]">
                        View Profile
                      </span>
                    </div>
                  </div>
                  <div className="text-center">
                    <h3 className="text-sm font-bold uppercase tracking-tight md:text-lg">
                      {designer.name}
                    </h3>
                    <p className="bds-gold-text mt-1 text-[9px] uppercase tracking-widest">
                      {designer.category}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* View All Button */}
            <div data-scroll-item data-speed="0.04" className="mt-20 text-center">
              <a
                href="/designers"
                className="bds-gold-bg group inline-flex items-center gap-4 rounded-full px-7 py-3.5 text-[10px] font-bold uppercase tracking-[0.4em] text-black transition hover:brightness-110"
              >
                See All Masterminds
                <span className="transition-transform group-hover:translate-x-2">→</span>
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default DesignersPage;