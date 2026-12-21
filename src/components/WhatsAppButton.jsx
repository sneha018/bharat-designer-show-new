import React, { useEffect, useState } from "react";

export default function StickyContact() {
  const whatsappNumber = "91724811136";
  const callNumber = "91724811146";
  const emailAddress = "info@bharatdesignershow.com"; // Replace with your email

  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  /* Compact on mobile, full size on sm+ screens; tighter vertical gap between tabs. */
  const tab =
    "bds-sc-tab group flex items-center overflow-hidden rounded-l-full border border-r-0 border-[#c99824]/70 bg-black text-[#f5d35e] shadow-[0_6px_20px_rgba(0,0,0,.6)] transition-all duration-300 hover:border-[#f5d35e] hover:text-black focus-visible:border-[#f5d35e] focus-visible:text-black focus-visible:outline-none";
  const label =
    "max-w-0 whitespace-nowrap pl-0 text-xs sm:text-sm font-bold opacity-0 transition-all duration-300 group-hover:max-w-[110px] group-hover:pl-4 sm:group-hover:pl-5 group-hover:opacity-100 group-focus-visible:max-w-[110px] group-focus-visible:pl-4 sm:group-focus-visible:pl-5 group-focus-visible:opacity-100";
  const icon = "flex h-9 w-9 sm:h-12 sm:w-12 shrink-0 items-center justify-center";

  const C = 2 * Math.PI * 19; // progress ring circumference

  return (
    <div
      className="fixed right-0 top-[74%] sm:top-[64%] z-50 flex -translate-y-1/2 flex-col items-end gap-1 sm:gap-2"
      style={{ fontFamily: '"Manrope", Arial, sans-serif' }}
    >
      <style>{`
        .bds-sc-gold-bg,
        .bds-sc-tab:hover,
        .bds-sc-tab:focus-visible {
          background-image: linear-gradient(115deg, #6e470b 0%, #9e6b14 22%, #f5d35e 48%, #c99824 72%, #7d520d 100%);
        }
      `}</style>

      {/* WhatsApp */}
      <a
        href={`https://wa.me/${whatsappNumber}?text=Hello!%20I%20would%20like%20to%20know%20more%20about%20Bharat%20Designer%20Show.`}
        target="_blank"
        rel="noopener noreferrer"
        className={tab}
        aria-label="Contact us on WhatsApp"
      >
        <span className={label}>WhatsApp</span>
        <span className={icon}>
          <svg className="h-4 w-4 sm:h-5 sm:w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12.012 2c-5.506 0-9.989 4.478-9.989 9.984 0 1.76.459 3.474 1.33 4.982l-1.413 5.161 5.283-1.386a9.948 9.948 0 004.789 1.228h.004c5.505 0 9.988-4.478 9.988-9.984 0-2.668-1.039-5.176-2.927-7.063a9.9 9.9 0 00-7.065-2.922zm5.666 14.195c-.24.674-1.398 1.285-1.936 1.341-.538.057-1.243.255-4.148-.912-3.486-1.401-5.719-4.945-5.892-5.176-.173-.231-1.412-1.88-1.412-3.585 0-1.705.892-2.544 1.21-2.891.317-.347.692-.433.923-.433.231 0 .462.002.663.012.212.01.498-.08.779.593.288.692.98 2.399 1.066 2.572.086.173.144.375.029.606-.115.231-.173.375-.346.577-.173.202-.365.423-.521.568-.173.161-.353.336-.152.682.202.346.897 1.48 1.926 2.397 1.322 1.179 2.438 1.545 2.784 1.718.346.173.548.144.75-.087.202-.231.865-1.01 1.096-1.357.231-.346.462-.288.779-.173.317.115 2.019.952 2.365 1.125.346.173.577.26.663.404.087.144.087.837-.153 1.511z" />
          </svg>
        </span>
      </a>

      {/* Call */}
      <a href={`tel:+${callNumber}`} className={tab} aria-label="Call us">
        <span className={label}>Call us</span>
        <span className={icon}>
          <svg className="h-4 w-4 sm:h-5 sm:w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
          </svg>
        </span>
      </a>

      {/* Email */}
      <a href={`mailto:${emailAddress}`} className={tab} aria-label="Email us">
        <span className={label}>Email us</span>
        <span className={icon}>
          <svg className="h-4 w-4 sm:h-5 sm:w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
          </svg>
        </span>
      </a>

      {/* Back to top, with a ring that fills as you scroll */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className="bds-sc-gold-bg group flex items-center overflow-hidden rounded-l-full border border-r-0 border-[#f5d35e] text-black shadow-[0_6px_20px_rgba(0,0,0,.6)] transition-all duration-300 hover:brightness-110 focus-visible:brightness-110 focus-visible:outline-none"
      >
        <span className={label}>Top</span>
        <span className="relative flex h-9 w-9 sm:h-12 sm:w-12 shrink-0 items-center justify-center">
          <svg className="absolute inset-0 h-9 w-9 sm:h-12 sm:w-12 -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
            <circle cx="24" cy="24" r="19" fill="none" stroke="rgba(0,0,0,.18)" strokeWidth="2.5" />
            <circle
              cx="24"
              cy="24"
              r="19"
              fill="none"
              stroke="#000"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={C}
              strokeDashoffset={C * (1 - progress)}
            />
          </svg>
          <svg
            className="relative h-4 w-4 sm:h-5 sm:w-5 transition-transform duration-300 group-hover:-translate-y-0.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            aria-hidden="true"
          >
            <path d="M12 19V5m-7 7 7-7 7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </button>
    </div>
  );
}