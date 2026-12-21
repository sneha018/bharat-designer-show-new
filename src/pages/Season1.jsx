import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import g1 from "../assets/videos/g1.mp4";
// കൂടുതൽ വീഡിയോകൾ ഉണ്ടെങ്കിൽ ഇവിടെ import ചെയ്യുക
// import v2 from "../assets/videos/v2.mp4";

import s1_img1 from "../assets/images/season1/_Y7A7025.JPG";
import s1_img2 from "../assets/images/season1/230A1210.JPG";
import s1_img3 from "../assets/images/season1/230A1263 (3).jpg";
import s1_img4 from "../assets/images/season1/_Y7A7015.JPG";
import s1_img5 from "../assets/images/season1/_Y7A7268.JPG";
import s1_img6 from "../assets/images/season1/_Y7A7363.JPG";
import s1_img7 from "../assets/images/season1/_Y7A7665.JPG";
import s1_img8 from "../assets/images/season1/_Y7A7597.JPG";
import s1_img9 from "../assets/images/season1/_Y7A7433 (1).JPG";
import s1_img10 from "../assets/images/season1/230A2372.JPG";
import s1_img11 from "../assets/images/season1/230A2588.JPG";
import s1_img12 from "../assets/images/season1/230A3021.jpg";
import s1_img13 from "../assets/images/season1/230A2449.JPG";
import s1_img14 from "../assets/images/season1/230A2503.JPG";
import s1_img15 from "../assets/images/season1/230A3034.JPG";
import s1_img16 from "../assets/images/season1/230A2305.JPG";

gsap.registerPlugin(ScrollTrigger);

const seasonOneGallery = [
  s1_img1,
  s1_img2,
  s1_img3,
  s1_img4,
  s1_img5,
  s1_img6,
  s1_img7,
  s1_img8,
  s1_img9,
  s1_img10,
  s1_img11,
  s1_img12,
  s1_img13,
  s1_img14,
  s1_img15,
  s1_img16,
];

// ഗാലറിയിൽ കാണിക്കേണ്ട വീഡിയോകൾ ഇവിടെ ആഡ് ചെയ്യുക
const seasonOneVideos = [
  { src: g1, title: "Season 01 — Runway Highlights" },
  // { src: v2, title: "Season 01 — Designer Walk" },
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

export default function Season() {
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
          trigger: ".season-one-gallery",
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
            aria-label="Fashion show runway video"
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
              Season 1
            </h1>

            <p className="mt-6 max-w-lg text-sm leading-7 text-white/75 sm:text-base">
              A celebration of Indian fashion, emerging talent, and the stories
              brought to life on the runway.
            </p>

            <a
              href="#season-one"
              className="bds-gold-border mt-8 inline-block border px-6 py-3 text-xs uppercase tracking-[0.25em] text-[#f5d35e] transition hover:bg-[#c99824]/20"
            >
              Explore the seasons
            </a>
          </div>

          <span className="absolute bottom-8 right-6 hidden text-xs uppercase tracking-[0.3em] text-white/60 md:block">
            Scroll to explore ↓
          </span>
        </section>

        {/* Season One */}
        <section
          id="season-one"
          className="bds-gold-border season-row mx-auto grid max-w-7xl items-center gap-12 border-b px-6 py-20 sm:px-10 md:grid-cols-2 lg:px-16"
        >
          <div className="season-photo relative" data-scroll-item data-speed="0.05">
            <div className="bds-gold-border absolute -bottom-4 -right-4 h-full w-full border" />
            <img
              src={s1_img1}
              alt="Season One runway collection"
              className="relative aspect-[4/3] w-full object-cover object-top"
            />
            <span className="bds-gold-text absolute bottom-4 left-4 bg-black/75 px-4 py-2 text-xs uppercase tracking-[0.25em]">
              Season 01 — India
            </span>
          </div>

          <div className="season-copy relative" data-scroll-item data-speed="-0.04">
            <span className="pointer-events-none absolute -top-20 right-0 font-serif text-[11rem] leading-none text-white/[0.04] sm:text-[14rem]">
              01
            </span>
            <p className="bds-gold-text relative text-xs uppercase tracking-[0.4em]">
              The beginning
            </p>
            <h2 className="relative mt-4 font-serif text-4xl uppercase sm:text-6xl">
              Season One
            </h2>
            <p className="relative mt-6 max-w-xl leading-8 text-white/65">
              The first chapter brought designers and fashion lovers together
              for a celebration of craft, culture, and individual expression.
              Explore the collection and relive the moments that started it all.
            </p>
            <p className="bds-gold-text relative mt-6 font-serif text-xl italic">
              A runway. A vision. A beginning.
            </p>
          </div>
        </section>

{/* Season One image & video gallery */}
        <section className="season-one-gallery mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-16">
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
                Season One Looks
              </h3>
            </div>

            {/* Images / Videos Toggle Buttons (in place of "The collection · 01—16") */}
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
                Images ({seasonOneGallery.length})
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
                Videos ({seasonOneVideos.length})
              </button>
            </div>
          </div>

          {activeMedia === "images" ? (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4" data-scroll-item data-speed="0.02">
              {seasonOneGallery.map((imgSrc, idx) => (
                <div
                  key={`s1-${idx}`}
                  className="bds-gold-border gallery-photo overflow-hidden border bg-zinc-950"
                >
                  <img
                    src={imgSrc}
                    alt={`Season One look ${idx + 1}`}
                    className="aspect-[3/4] w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3" data-scroll-item data-speed="0.02">
              {seasonOneVideos.map((video, idx) => (
                <div
                  key={`s1-vid-${idx}`}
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