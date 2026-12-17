// import { ArrowRight, Heart, Leaf, ShieldCheck, Store } from "lucide-react";
// import { useEffect, useState } from "react";

// import { BENEFITS } from "../data/homeData";
// import BANNERS from "../data/bannerData";

// const icons = {
//   leaf: Leaf,
//   shield: ShieldCheck,
//   store: Store,
//   heart: Heart,
// };

// export default function HeroSection() {
//   // =========================================
//   // BANNER STATE
//   // =========================================

//   const [currentBanner, setCurrentBanner] = useState(0);

//   // =========================================
//   // AUTO BANNER CHANGE
//   // =========================================

//   useEffect(() => {
//     if (!BANNERS || BANNERS.length <= 1) return;

//     const interval = setInterval(() => {
//       setCurrentBanner((prev) => {
//         return (prev + 1) % BANNERS.length;
//       });
//     }, 5000);

//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <section
//       id="home"
//       className="
//         relative
//         scroll-mt-16
//         overflow-hidden
//         bg-[#f8f9f5]
//       "
//     >
//       {/* =====================================================
//           FULL BACKGROUND BANNER
//       ===================================================== */}

//       <div className="absolute inset-0 z-0">
//         {BANNERS.map((banner, index) => (
//           <div
//             key={banner.id}
//             className={`
//               absolute
//               inset-0
//               transition-opacity
//               duration-1000
//               ease-in-out
//               ${index === currentBanner ? "z-10 opacity-100" : "z-0 opacity-0"}
//             `}
//             style={{
//               backgroundImage: `url("${banner.image}")`,
//               backgroundSize: "cover",
//               backgroundPosition: "center",
//               backgroundRepeat: "no-repeat",
//             }}
//             aria-label={banner.alt}
//           />
//         ))}
//       </div>

//       {/* =====================================================
//           LEFT SIDE WHITE FOG / READABILITY
//           Keeps the text easy to read
//       ===================================================== */}

//       {/* =====================================================
//           VERY LIGHT OVERLAY
//           Helps the banner blend with your EatProtein theme
//       ===================================================== */}

//       {/* =====================================================
//           MAIN CONTENT
//       ===================================================== */}

//       <div
//         className="
//           relative
//           z-10
//           mx-auto
//           grid
//           min-h-[600px]
//           max-w-[1500px]
//           grid-cols-1
//           lg:grid-cols-[44%_56%]
//         "
//       >
//         {/* =====================================================
//             LEFT CONTENT
//         ===================================================== */}

//         <div
//           className="
//             relative
//             z-20
//             flex
//             flex-col
//             justify-center
//             px-6
//             py-12
//             lg:px-7
//           "
//         >
//           <h1
//             className="
//               max-w-[500px]
//               text-[42px]
//               font-black
//               leading-[0.98]
//               tracking-[-1.7px]
//               text-protein-dark
//               sm:text-[49px]
//             "
//           >
//             Healthy
//             <br />
//             Protein Choices
//             <br />
//             <span className="text-protein-green">for a Better You</span>
//           </h1>

//           <p
//             className="
//               mt-4
//               max-w-[465px]
//               text-[15px]
//               leading-6
//               text-slate-700
//             "
//           >
//             Discover high protein foods from local stores, make smarter choices
//             with nutrition intelligence and live a healthier, stronger life.
//           </p>

//           {/* =================================================
//               EXPLORE BUTTON
//           ================================================= */}

//           <div className="mt-5 flex flex-wrap items-center gap-3">
//             {/* Explore High Protein Foods */}
//             <button
//               onClick={() =>
//                 document.getElementById("foods")?.scrollIntoView({
//                   behavior: "smooth",
//                 })
//               }
//               className="
//       flex w-fit items-center gap-2
//       rounded-full
//       bg-gradient-to-r from-protein-orange to-orange-500
//       px-7 py-3
//       text-sm font-bold text-white
//       shadow-md
//       transition duration-300
//       hover:-translate-y-0.5
//     "
//             >
//               Explore High Protein Foods
//               <ArrowRight size={17} />
//             </button>

//             {/* Calculate Your Needs */}
//             <button
//               onClick={() =>
//                 document.getElementById("protein-calculator")?.scrollIntoView({
//                   behavior: "smooth",
//                 })
//               }
//               className="
//       flex w-fit items-center gap-2
//       rounded-full
//       border-2 border-green-700
//       bg-transparent
//       px-7 py-3
//       text-sm font-bold text-green-800
//       transition-all duration-300
//       hover:-translate-y-0.5
//       hover:bg-green-700
//       hover:text-white
//       hover:shadow-md
//     "
//             >
//               Calculate Your Needs
//               {/* <ArrowRight size={17} /> */}
//             </button>
//           </div>

//           {/* =================================================
//               BENEFITS
//           ================================================= */}

//           <div
//             className="
//               mt-5
//               grid
//               max-w-[480px]
//               grid-cols-4
//               gap-3
//             "
//           >
//             {BENEFITS.map((item) => {
//               const Icon = icons[item.icon];

//               return (
//                 <div key={item.title} className="text-center">
//                   <div
//                     className="
//                       mx-auto
//                       mb-2
//                       grid
//                       h-12
//                       w-12
//                       place-items-center
//                       rounded-full
//                       border
//                       border-green-100
//                       bg-white
//                       text-protein-green
//                       shadow-sm
//                     "
//                   >
//                     <Icon size={22} strokeWidth={1.8} />
//                   </div>

//                   <p
//                     className="
//                       text-[12px]
//                       font-semibold
//                       leading-3
//                       text-slate-800
//                     "
//                   >
//                     {item.title}
//                   </p>

//                   <p
//                     className="
//                       text-[12px]
//                       font-semibold
//                       leading-3
//                       text-slate-800
//                     "
//                   >
//                     {item.subtitle}
//                   </p>
//                 </div>
//               );
//             })}
//           </div>
//         </div>

//         {/* =====================================================
//             RIGHT SIDE
//             Kept only to preserve the original layout width.
//             The banner is now behind the complete section.
//         ===================================================== */}

//         <div className="relative min-h-[420px]" />
//       </div>

//       {/* =====================================================
//           NUTRITION CONTAINER
//           YOUR COMMENTED CONTAINER IS KEPT
//       ===================================================== */}

//       <div
//         className="
//           absolute
//           bottom-14
//           right-20
//           z-20
//           hidden
//           w-40
//           rounded-xl
//           bg-white
//           p-4
//           shadow-xl
//           sm:block
//         "
//       >
//         <p className="text-[11px] font-bold text-slate-800">High Protein</p>

//         <span
//           className="
//             mt-1
//             inline-block
//             rounded
//             bg-green-100
//             px-2
//             py-1
//             text-[10px]
//             font-bold
//             text-green-700
//           "
//         >
//           24g Protein
//         </span>

//         <p
//           className="
//             mt-3
//             text-[10px]
//             font-semibold
//             text-slate-700
//           "
//         >
//           🌿 Nutri Score <b className="text-green-700">A</b>
//         </p>

//         <p
//           className="
//             mt-2
//             text-[10px]
//             font-semibold
//             text-slate-700
//           "
//         >
//           🧡 Healthy Choice
//         </p>
//       </div>

//       {/* =====================================================
//           BANNER DOTS
//       ===================================================== */}

//       <div
//         className="
//           absolute
//           bottom-4
//           left-1/2
//           z-30
//           flex
//           -translate-x-1/2
//           items-center
//           gap-1.5
//         "
//       >
//         {BANNERS.map((banner, index) => (
//           <button
//             key={banner.id}
//             type="button"
//             onClick={() => setCurrentBanner(index)}
//             aria-label={`Go to banner ${index + 1}`}
//             className={`
//               h-1.5
//               rounded-full
//               transition-all
//               duration-300
//               ${
//                 index === currentBanner
//                   ? "w-6 bg-protein-green"
//                   : "w-1.5 bg-white/80"
//               }
//             `}
//           />
//         ))}
//       </div>
//     </section>
//   );
// }

// import { ArrowRight, Heart, Leaf, ShieldCheck, Store } from "lucide-react";
// import { useEffect, useState, useCallback } from "react";

// import { BENEFITS } from "../data/homeData";
// import BANNERS from "../data/bannerData";

// const icons = {
//   leaf: Leaf,
//   shield: ShieldCheck,
//   store: Store,
//   heart: Heart,
// };

// export default function HeroSection() {
//   const [currentBanner, setCurrentBanner] = useState(0);

//   // Automatically change banners.
//   useEffect(() => {
//     if (!BANNERS || BANNERS.length <= 1) return;

//     const interval = setInterval(() => {
//       setCurrentBanner((prev) => (prev + 1) % BANNERS.length);
//     }, 5000);

//     return () => clearInterval(interval);
//   }, []);

//   // Scroll directly to the Protein Calculator section.
//   const scrollToCalculator = useCallback(() => {
//     const calculator = document.getElementById("protein-calculator");

//     if (!calculator) {
//       console.warn(
//         'Protein Calculator section not found. Check that its ID is "protein-calculator".'
//       );
//       return;
//     }

//     const navbar = document.querySelector("header");
//     const navbarHeight = navbar?.getBoundingClientRect().height ?? 0;

//     const targetPosition =
//       calculator.getBoundingClientRect().top +
//       window.scrollY -
//       navbarHeight;

//     window.scrollTo({
//       top: Math.max(0, targetPosition),
//       behavior: "smooth",
//     });
//   }, []);

//   // Scroll to the Protein Foods section.
//   const scrollToFoods = () => {
//     const foods = document.getElementById("foods");

//     if (!foods) return;

//     const navbar = document.querySelector("header");
//     const navbarHeight = navbar?.getBoundingClientRect().height ?? 0;

//     const targetPosition =
//       foods.getBoundingClientRect().top +
//       window.scrollY -
//       navbarHeight;

//     window.scrollTo({
//       top: Math.max(0, targetPosition),
//       behavior: "smooth",
//     });
//   };

//   return (
//     <section
//       id="home"
//       className="relative scroll-mt-16 overflow-hidden bg-[#f8f9f5]"
//     >
//       {/* FULL BACKGROUND BANNER */}
//       <div className="absolute inset-0 z-0">
//         {BANNERS.map((banner, index) => (
//           <div
//             key={banner.id}
//             className={`
//               absolute inset-0
//               transition-opacity duration-1000 ease-in-out
//               ${
//                 index === currentBanner
//                   ? "z-10 opacity-100"
//                   : "z-0 opacity-0"
//               }
//             `}
//             style={{
//               backgroundImage: `url("${banner.image}")`,
//               backgroundSize: "cover",
//               backgroundPosition: "center",
//               backgroundRepeat: "no-repeat",
//             }}
//             aria-label={banner.alt}
//           />
//         ))}
//       </div>

//       {/* MAIN CONTENT */}
//       <div
//         className="
//           relative z-10 mx-auto grid min-h-[600px]
//           max-w-[1500px] grid-cols-1 lg:grid-cols-[44%_56%]
//         "
//       >
//         {/* LEFT CONTENT */}
//         <div
//           className="
//             relative z-20 flex flex-col justify-center
//             px-6 py-12 lg:px-7
//           "
//         >
//           <h1
//             className="
//               max-w-[500px] text-[42px] font-black
//               leading-[0.98] tracking-[-1.7px]
//               text-protein-dark sm:text-[49px]
//             "
//           >
//             Healthy
//             <br />
//             Protein Choices
//             <br />
//             <span className="text-protein-green">
//               for a Better You
//             </span>
//           </h1>

//           <p
//             className="
//               mt-4 max-w-[465px] text-[15px]
//               leading-6 text-slate-700
//             "
//           >
//             Discover high protein foods from local stores, make smarter
//             choices with nutrition intelligence and live a healthier,
//             stronger life.
//           </p>

//           {/* ACTION BUTTONS */}
//           <div className="mt-5 flex flex-wrap items-center gap-3">
//             {/* Explore High Protein Foods */}
//             <button
//               type="button"
//               onClick={scrollToFoods}
//               className="
//                 flex w-fit items-center gap-2 rounded-full
//                 bg-gradient-to-r from-protein-orange to-orange-500
//                 px-7 py-3 text-sm font-bold text-white shadow-md
//                 transition duration-300 hover:-translate-y-0.5
//               "
//             >
//               Explore High Protein Foods
//               <ArrowRight size={17} />
//             </button>

//             {/* Calculate Your Needs */}
//             <button
//               type="button"
//               onClick={scrollToCalculator}
//               className="
//                 flex w-fit items-center gap-2 rounded-full
//                 border-2 border-green-700 bg-transparent
//                 px-7 py-3 text-sm font-bold text-green-800
//                 transition-all duration-300
//                 hover:-translate-y-0.5 hover:bg-green-700
//                 hover:text-white hover:shadow-md
//               "
//             >
//               Calculate Your Needs
//             </button>
//           </div>

//           {/* BENEFITS */}
//           <div
//             className="
//               mt-5 grid max-w-[480px]
//               grid-cols-4 gap-3
//             "
//           >
//             {BENEFITS.map((item) => {
//               const Icon = icons[item.icon];

//               if (!Icon) return null;

//               return (
//                 <div key={item.title} className="text-center">
//                   <div
//                     className="
//                       mx-auto mb-2 grid h-12 w-12
//                       place-items-center rounded-full
//                       border border-green-100 bg-white
//                       text-protein-green shadow-sm
//                     "
//                   >
//                     <Icon size={22} strokeWidth={1.8} />
//                   </div>

//                   <p
//                     className="
//                       text-[12px] font-semibold
//                       leading-3 text-slate-800
//                     "
//                   >
//                     {item.title}
//                   </p>

//                   <p
//                     className="
//                       text-[12px] font-semibold
//                       leading-3 text-slate-800
//                     "
//                   >
//                     {item.subtitle}
//                   </p>
//                 </div>
//               );
//             })}
//           </div>
//         </div>

//         {/* RIGHT SIDE: PRESERVE ORIGINAL LAYOUT */}
//         <div className="relative min-h-[420px]" />
//       </div>

//       {/* NUTRITION CARD */}
//       <div
//         className="
//           absolute bottom-14 right-20 z-20 hidden w-40
//           rounded-xl bg-white p-4 shadow-xl sm:block
//         "
//       >
//         <p className="text-[11px] font-bold text-slate-800">
//           High Protein
//         </p>

//         <span
//           className="
//             mt-1 inline-block rounded bg-green-100
//             px-2 py-1 text-[10px] font-bold text-green-700
//           "
//         >
//           24g Protein
//         </span>

//         <p className="mt-3 text-[10px] font-semibold text-slate-700">
//           🌿 Nutri Score <b className="text-green-700">A</b>
//         </p>

//         <p className="mt-2 text-[10px] font-semibold text-slate-700">
//           🧡 Healthy Choice
//         </p>
//       </div>

//       {/* BANNER DOTS */}
//       <div
//         className="
//           absolute bottom-4 left-1/2 z-30
//           flex -translate-x-1/2 items-center gap-1.5
//         "
//       >
//         {BANNERS.map((banner, index) => (
//           <button
//             key={banner.id}
//             type="button"
//             onClick={() => setCurrentBanner(index)}
//             aria-label={`Go to banner ${index + 1}`}
//             aria-pressed={index === currentBanner}
//             className={`
//               h-1.5 rounded-full transition-all duration-300
//               ${
//                 index === currentBanner
//                   ? "w-6 bg-protein-green"
//                   : "w-1.5 bg-white/80"
//               }
//             `}
//           />
//         ))}
//       </div>
//     </section>
//   );
// }



import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Heart,
  Leaf,
  ShieldCheck,
  Store,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { BENEFITS } from "../data/homeData";
import LOCAL_BANNERS from "../data/bannerData";
import { getHomeBanners } from "../api/bannerApi";

// The local banners are only a fallback when the banner API fails or has no
// HOME banners. Their food sits on the right, so they are anchored there;
// API banners have text printed on the left, so they are shown centred.
const FALLBACK_BANNERS = LOCAL_BANNERS.map((banner) => ({
  ...banner,
  position: "object-right",
}));

const icons = {
  leaf: Leaf,
  shield: ShieldCheck,
  store: Store,
  heart: Heart,
};

const AUTO_PLAY_MS = 5000;

export default function HeroSection() {
  // HOME banners from the admin panel (GET /Banner/list).
  const [banners, setBanners] = useState([]);
  const [bannersLoading, setBannersLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    getHomeBanners()
      .then((homeBanners) => {
        if (cancelled) return;
        setBanners(homeBanners.length ? homeBanners : FALLBACK_BANNERS);
      })
      .catch((error) => {
        console.error("Home banner API error:", error);
        if (!cancelled) setBanners(FALLBACK_BANNERS);
      })
      .finally(() => {
        if (!cancelled) setBannersLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const total = banners.length;
  const [currentBanner, setCurrentBanner] = useState(0);
  const [paused, setPaused] = useState(false);
  // Bumped on manual navigation so the auto-play timer starts again.
  const [timerKey, setTimerKey] = useState(0);

  // Automatically change banners (paused while the pointer is on the banner).
  useEffect(() => {
    if (total <= 1 || paused) return undefined;

    const interval = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % total);
    }, AUTO_PLAY_MS);

    return () => clearInterval(interval);
  }, [total, paused, timerKey]);

  // Only download banners that are showing or up next, instead of all of them
  // on first load. Banners already loaded stay loaded so the fade is smooth.
  const [loadedBanners, setLoadedBanners] = useState(() => new Set([0, 1]));

  // A new banner list starts again from the first banner.
  useEffect(() => {
    setCurrentBanner(0);
    setLoadedBanners(new Set([0, 1]));
  }, [banners]);
  useEffect(() => {
    if (!total) return;
    const next = (currentBanner + 1) % total;
    const prev = (currentBanner - 1 + total) % total;
    setLoadedBanners((loaded) =>
      loaded.has(currentBanner) && loaded.has(next) && loaded.has(prev)
        ? loaded
        : new Set([...loaded, currentBanner, next, prev])
    );
  }, [currentBanner, total]);

  const goTo = useCallback((index) => {
    setCurrentBanner(index);
    setTimerKey((key) => key + 1);
  }, []);

  const goNext = () => goTo((currentBanner + 1) % total);
  const goPrev = () => goTo((currentBanner - 1 + total) % total);

  // Scroll to a Home section with the fixed navbar offset.
  const scrollToSection = useCallback((sectionId) => {
    const section = document.getElementById(sectionId);

    if (!section) {
      console.warn(`Section with ID "${sectionId}" was not found.`);
      return;
    }

    const navbar = document.querySelector("header");
    const navbarHeight = navbar?.getBoundingClientRect().height ?? 0;

    const targetPosition =
      section.getBoundingClientRect().top +
      window.scrollY -
      navbarHeight -
      8;

    window.scrollTo({
      top: Math.max(0, targetPosition),
      behavior: "smooth",
    });
  }, []);

  const banner = banners[currentBanner];

  return (
    <section
      id="home"
      className="relative scroll-mt-16 overflow-hidden bg-[#F7FAF8]"
    >
      <div className="mx-auto grid w-full max-w-[1480px] grid-cols-1 items-center gap-10 px-5 py-10 sm:px-8 sm:py-12 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-12 lg:px-12 lg:py-14">
        {/* LEFT: TEXT AND ACTIONS (below the dots on mobile) */}
        <div className="order-3 flex min-w-0 flex-col justify-center gap-7 xl:order-none xl:gap-5">
          <div className="flex flex-col gap-4">
            <h1 className="text-[38px] font-extrabold leading-[1.08] tracking-[-0.025em] text-theme-ink sm:text-[46px] lg:text-[52px]">
              Healthy
              <br />
              Protein Choices
              <br />
              <span className="text-theme-primary">For a Better You</span>
            </h1>

            <p className="max-w-[500px] text-base leading-[1.6] text-theme-ink-muted sm:text-[17px]">
              Discover high protein foods from local stores, make smarter
              choices with nutrition intelligence and live a healthier,
              stronger life.
            </p>
          </div>

          {/* ACTION BUTTONS */}
          {/* Side by side on every screen size; on small phones the two
              buttons share the width equally. */}
          <div className="grid grid-cols-2 items-stretch gap-3 sm:flex sm:flex-wrap sm:items-center sm:gap-4 xl:gap-3">
            <button
              type="button"
              onClick={() => scrollToSection("high-protein-foods")}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-theme-accent px-3 py-3 text-center text-[13px] font-semibold leading-tight text-white shadow-sm transition-colors hover:bg-theme-accent-hover sm:gap-2.5 sm:whitespace-nowrap sm:px-7 xl:px-5 sm:py-3.5 sm:text-[15px]"
            >
              Explore High Protein Foods
              <ArrowRight size={17} className="shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection("protein-calculator")}
              className="inline-flex items-center justify-center rounded-xl border border-theme-primary/30 bg-white px-3 py-3 text-center text-[13px] font-semibold leading-tight text-theme-primary transition-colors hover:bg-theme-surface-alt sm:whitespace-nowrap sm:px-7 sm:py-3.5 sm:text-[15px] xl:px-5"
            >
              Calculate Your Needs
            </button>
          </div>

          {/* BENEFITS */}
          <div className="grid grid-cols-2 gap-4 border-t border-theme-border/70 pt-4 sm:grid-cols-4">
            {BENEFITS.map((item) => {
              const Icon = icons[item.icon];
              if (!Icon) return null;

              return (
                <div key={item.title} className="flex flex-col items-start gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-theme-border bg-white text-theme-primary">
                    <Icon size={20} strokeWidth={1.8} />
                  </div>
                  <span className="text-[13px] font-medium leading-snug text-theme-ink">
                    {item.title} {item.subtitle}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT: BANNER CAROUSEL (shown first on mobile, above the text) */}
        <div className="order-1 min-w-0 xl:order-none">
          <div
            className="relative"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            {/* Same shape as the admin banners (1600 x 838) on every screen,
                so the whole banner is always visible (nothing cropped). */}
            <div className="relative aspect-[1600/838] overflow-hidden rounded-[20px] bg-theme-surface-alt">
              {/* Loading placeholder until the banner API answers */}
              {bannersLoading && (
                <div
                  className="absolute inset-0 animate-pulse bg-gradient-to-br from-theme-surface-alt via-white to-theme-surface"
                  aria-label="Loading banners"
                />
              )}

              {banners.map((item, index) => {
                const isCurrent = index === currentBanner;
                const image = (
                  <img
                    src={loadedBanners.has(index) ? item.image : undefined}
                    alt={isCurrent ? item.alt : ""}
                    aria-hidden={!isCurrent}
                    loading={index === 0 ? "eager" : "lazy"}
                    decoding="async"
                    className={`h-full w-full object-cover ${item.position ?? "object-center"}`}
                  />
                );

                return (
                  <div
                    key={item.id}
                    className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                      isCurrent ? "opacity-100" : "pointer-events-none opacity-0"
                    }`}
                  >
                    {item.link ? (
                      <a
                        href={item.link}
                        target={/^https?:/i.test(item.link) ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        tabIndex={isCurrent ? 0 : -1}
                        aria-label={item.alt}
                        className="block h-full w-full"
                      >
                        {image}
                      </a>
                    ) : (
                      image
                    )}
                  </div>
                );
              })}

              {/* Slide label */}
              {/* {banner && (
                <div className="absolute left-4 top-4 flex max-w-[calc(100%-8rem)] items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-[12px] font-semibold text-theme-ink shadow-sm">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-theme-primary" />
                  <span className="truncate">{banner.label ?? banner.alt}</span>
                </div>
              )} */}

              {/* Previous / next */}
              {/* {total > 1 && (
                <div className="absolute right-4 top-4 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous banner"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-theme-ink shadow-sm transition-colors hover:bg-white"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next banner"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-theme-ink shadow-sm transition-colors hover:bg-white"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              )} */}
            </div>

          </div>
        </div>

        {/* DOTS: centred between the banner and the text on mobile, and
            centred across the whole hero under both columns on desktop. */}
        {total > 1 && (
          <div className="order-2 -mt-6 flex items-center justify-center gap-2 xl:order-none xl:col-span-2 xl:-mt-4">
            {banners.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => goTo(index)}
                aria-label={`Go to banner ${index + 1}`}
                aria-current={index === currentBanner}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentBanner
                    ? "w-7 bg-theme-primary"
                    : "w-2 bg-theme-border-strong/50 hover:bg-theme-border-strong"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
