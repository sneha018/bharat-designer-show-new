import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import g1 from "../assets/videos/g1.mp4";
// Season 3 വീഡിയോകൾ ഉണ്ടെങ്കിൽ ഇവിടെ import ചെയ്യുക
// import s3_v1 from "../assets/videos/season3_highlight.mp4";

// src/assets/images/season3/ ഫോൾഡറിലെ എല്ലാ ഇമേജുകളും ഓട്ടോമാറ്റിക്കായി എടുക്കാൻ:
const s3ImgModules = import.meta.glob(
  "../assets/images/season3/*.{jpg,JPG,jpeg,JPEG,png,PNG,webp}",
  { eager: true, import: "default" }
);

const s3FolderImages = Object.entries(s3ImgModules)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, src]) => src);

const heroFolderImages = [
  "/hero/s3r6.JPG",
  "/hero/s3r2.JPG",
  "/hero/s3r1.JPG",
  "/hero/s3a.JPG",
  "/hero/IMG_6336.JPG",
//   "/hero/IMG_6336 (1).JPG",
  "/hero/230A2025.JPG",
  "/hero/230A1992.JPG",
//   "/hero/230A1957.jpg",
//   "/hero/230A1927.jpg",
//   "/hero/230A1923.jpg",
//   "/hero/230A1849.JPG",
//   "/hero/230A1374.jpg",
//   "/hero/230A1252.JPG",
  "/hero/8C7A8080.JPG",
  "/hero/_Y7A7866.JPG",
  "/hero/_Y7A7857.JPG",
//   "/hero/_Y7A7582 Copy.jpg",
  "/hero/_Y7A7483.JPG",
//   "/hero/_Y7A7433.JPG",
  "/hero/_Y7A7126.jpg",
//   "/hero/_Y7A7029.JPG",
//   "/hero/_Y7A7024.JPG",
  "/hero/season31.JPG",
  "/hero/sc1.JPG",
  "/hero/sbb4.JPG",
  "/hero/sbb3.JPG",
  "/hero/sbb1.JPG",
  "/hero/sb10.JPG",
  "/hero/sb8.JPG",
  "/hero/sb7.JPG",
  "/hero/sb6.JPG",
  "/hero/sb5.JPG",
  "/hero/sb3.JPG",
  "/hero/sb2.JPG",
  "/hero/sb1.JPG",
  "/hero/saa9.JPG",
  "/hero/saa8.JPG",
  "/hero/saa7.JPG",
  "/hero/saa6.JPG",
  "/hero/saa5.JPG",
  "/hero/saa4.JPG",
  "/hero/saa3.JPG",
  "/hero/saa2.JPG",
  "/hero/saa1.JPG",
  "/hero/sa9.JPG",
  "/hero/sa8.JPG",
  "/hero/sa7.JPG",
  "/hero/sa6.JPG",
  "/hero/sa3.JPG",
  "/hero/sa2.JPG",
  "/hero/sa1.JPG",
  "/hero/s316.JPG",
  "/hero/s315.JPG",
  "/hero/s314.JPG",
  "/hero/s312.JPG",
  "/hero/s311.JPG",
  "/hero/s310.JPG",
  "/hero/s39.JPG",
  "/hero/s38.JPG",
  "/hero/s37.JPG",
  "/hero/s36.JPG",
  "/hero/s35.JPG",
  "/hero/s34.JPG",
  "/hero/s33.JPG",
  "/hero/s32.JPG",
].map((path) => encodeURI(path));

const seasonThreeGallery = Array.from(new Set([...s3FolderImages, ...heroFolderImages]));

const seasonThreeVideos = [
  { src: g1, title: "Season 03 — Runway Highlights" },
  // { src: s3_v1, title: "Season 03 — Grand Finale" },
];

gsap.registerPlugin(ScrollTrigger);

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
        const speed = parseFloat(el.getAttribute("data-speed") || "0.05");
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

export default function SeasonThree() {
  const containerRef = useRef(null);
  const { pageRef, progress } = useContinuousScrollMotion();
  const [activeMedia, setActiveMedia] = useState("images"); // "images" | "videos"

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-copy > *", {
        y: 35,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
      });

      gsap.utils.toArray(".season-row").forEach((section) => {
        gsap.from(section.querySelectorAll(".season-photo, .season-copy"), {
          y: 35,
          opacity: 0,
          duration: 0.8,
          stagger: 0.18,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            once: true,
          },
        });
      });

      gsap.from(".gallery-photo", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.05,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".season-three-gallery",
          start: "top 85%",
          once: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const setRefs = (el) => {
    containerRef.current = el;
    pageRef.current = el;
  };

  const featuredImage = seasonThreeGallery[0];

  return (
    <>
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

      <main ref={setRefs} className="min-h-screen overflow-hidden bg-[#080808] text-white">
        {/* Hero */}
        <section className="relative flex min-h-[78vh] items-end overflow-hidden">
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src={g1}
            autoPlay
            muted
            loop
            playsInline
            aria-label="Season 3 fashion show runway video"
          />

          <div className="absolute inset-0 bg-black/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-black/20 to-black/20" />

          <div
            data-scroll-item
            data-speed="0.05"
            className="hero-copy relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 sm:px-10 lg:px-16"
          >
            <p className="bds-gold-text text-xs uppercase tracking-[0.45em]">
              Bharat Designer Show
            </p>

            <h1 className="mt-5 font-serif text-6xl uppercase italic leading-[0.95] text-transparent [-webkit-text-stroke:1px_#f5d35e] sm:text-8xl lg:text-[9rem]">
              Season 3
            </h1>

            <p className="mt-6 max-w-lg text-sm leading-7 text-white/75 sm:text-base">
              The grand third chapter — bold couture, visionary designers, and
              unforgettable runway moments across India.
            </p>

            <a
              href="#season-three"
              className="bds-gold-border mt-8 inline-block border px-6 py-3 text-xs uppercase tracking-[0.25em] text-[#f5d35e] transition hover:bg-[#c99824]/20"
            >
              Explore Season 3
            </a>
          </div>

          <span className="absolute bottom-8 right-6 hidden text-xs uppercase tracking-[0.3em] text-white/60 md:block">
            Scroll to explore ↓
          </span>
        </section>

        {/* Season Three Intro */}
        <section
          id="season-three"
          className="bds-gold-border season-row mx-auto grid max-w-7xl items-center gap-12 border-b px-6 py-20 sm:px-10 md:grid-cols-2 lg:px-16"
        >
          <div className="season-photo relative" data-scroll-item data-speed="0.05">
            <div className="bds-gold-border absolute -bottom-4 -right-4 h-full w-full border" />
            {featuredImage ? (
              <img
                src={featuredImage}
                alt="Season Three runway collection"
                className="relative aspect-[4/3] w-full object-cover object-top"
              />
            ) : (
              <div className="relative flex aspect-[4/3] w-full items-center justify-center bg-zinc-950 text-xs uppercase tracking-[0.25em] text-white/40">
                Add images to src/assets/images/season3/
              </div>
            )}
            <span className="bds-gold-text absolute bottom-4 left-4 bg-black/75 px-4 py-2 text-xs uppercase tracking-[0.25em]">
              Season 03 — India
            </span>
          </div>

          <div className="season-copy relative" data-scroll-item data-speed="-0.04">
            <span className="pointer-events-none absolute -top-20 right-0 font-serif text-[11rem] leading-none text-white/[0.04] sm:text-[14rem]">
              03
            </span>
            <p className="bds-gold-text relative text-xs uppercase tracking-[0.4em]">
              The new era
            </p>
            <h2 className="relative mt-4 font-serif text-4xl uppercase sm:text-6xl">
              Season Three
            </h2>
            <p className="relative mt-6 max-w-xl leading-8 text-white/65">
              Building on two landmark seasons, Season Three elevates Indian
              fashion onto a bigger stage — celebrating heritage craftsmanship,
              contemporary silhouettes, and emerging voices on the runway.
            </p>
            <p className="bds-gold-text relative mt-6 font-serif text-xl italic">
              Bigger stage. Bolder craft. Season 03.
            </p>
          </div>
        </section>

        {/* Season Three Image & Video Gallery */}
        <section className="season-three-gallery mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-16">
          <div
            data-scroll-item
            data-speed="0.04"
            className="mb-8 flex flex-wrap items-end justify-between gap-4"
          >
            <div>
              <p className="bds-gold-text text-xs uppercase tracking-[0.4em]">
                Runway archive
              </p>
              <h3 className="mt-3 font-serif text-3xl uppercase sm:text-4xl">
                Season Three Looks
              </h3>
            </div>

            {/* Images / Videos Toggle Buttons */}
            <div className="bds-gold-border inline-flex border bg-zinc-950 p-1">
              <button
                type="button"
                onClick={() => setActiveMedia("images")}
                className={`px-5 py-2 text-xs uppercase tracking-[0.25em] transition ${
                  activeMedia === "images"
                    ? "bds-gold-bg font-semibold text-black"
                    : "text-white/70 hover:text-[#f5d35e]"
                }`}
              >
                Images
              </button>
              <button
                type="button"
                onClick={() => setActiveMedia("videos")}
                className={`px-5 py-2 text-xs uppercase tracking-[0.25em] transition ${
                  activeMedia === "videos"
                    ? "bds-gold-bg font-semibold text-black"
                    : "text-white/70 hover:text-[#f5d35e]"
                }`}
              >
                Videos
              </button>
            </div>
          </div>

          {activeMedia === "images" ? (
            seasonThreeGallery.length === 0 ? (
              <p className="text-sm text-white/50">
                Season 3 images coming soon. Drop photos in{" "}
                <code className="text-[#f5d35e]">src/assets/images/season3/</code>.
              </p>
            ) : (
              <div
                className="grid grid-cols-2 gap-4 sm:grid-cols-4"
                data-scroll-item
                data-speed="0.02"
              >
                {seasonThreeGallery.map((imgSrc, idx) => (
                  <div
                    key={`s3-${idx}`}
                    className="bds-gold-border gallery-photo overflow-hidden border bg-zinc-950"
                  >
                    <img
                      src={imgSrc}
                      alt={`Season Three look ${idx + 1}`}
                      className="aspect-[3/4] w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            )
          ) : (
            <div
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
              data-scroll-item
              data-speed="0.02"
            >
              {seasonThreeVideos.map((video, idx) => (
                <div
                  key={`s3-vid-${idx}`}
                  className="bds-gold-border overflow-hidden border bg-zinc-950"
                >
                  <video
                    src={video.src}
                    controls
                    playsInline
                    preload="metadata"
                    className="aspect-[3/4] w-full bg-black object-cover"
                  />
                  {video.title && (
                    <p className="bds-gold-text border-t border-white/10 px-4 py-3 text-xs uppercase tracking-[0.2em]">
                      {video.title}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </>
  );
}