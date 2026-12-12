// import { useEffect, useState } from "react";

// const WebsiteLoader = () => {
//   const [visible, setVisible] = useState(true);
//   const [fadeOut, setFadeOut] = useState(false);

//   useEffect(() => {
//     // Show the loader for 2.5 seconds
//     const timer = setTimeout(() => {
//       setFadeOut(true);

//       // Remove loader after fade animation
//       const removeTimer = setTimeout(() => {
//         setVisible(false);
//       }, 500);

//       return () => clearTimeout(removeTimer);
//     }, 2500);

//     return () => clearTimeout(timer);
//   }, []);

//   if (!visible) return null;

//   return (
//     <div
//       className={`fixed inset-0 z-[9999] flex items-center justify-center
//         bg-white transition-opacity duration-500 ease-in-out
//         ${fadeOut ? "opacity-0" : "opacity-100"}`}
//     >
//       <div className="flex flex-col items-center justify-center">

//         {/* MP4 Loader */}
//         <video
//           src="/eatprotein-loader.mp4"
//           autoPlay
//           muted
//           loop
//           playsInline
//           className="w-44 h-44 sm:w-56 sm:h-56 object-contain"
//         />

//         {/* If you want to use GIF instead, replace video with:
//         <img
//           src="/eatprotein-loader.gif"
//           alt="EatProtein Loading"
//           className="w-44 h-44 sm:w-56 sm:h-56 object-contain"
//         />
//         */}

//         {/* Loading Text */}
//         <p className="mt-3 text-sm font-semibold tracking-widest text-[#258440]">
//           LOADING...
//         </p>

//       </div>
//     </div>
//   );
// };

// export default WebsiteLoader;

// import { useEffect, useState } from "react";

// export default function WebsiteLoader({ onComplete }) {
//   const [fadeOut, setFadeOut] = useState(false);

//   useEffect(() => {
//     const fadeTimer = setTimeout(() => {
//       setFadeOut(true);
//     }, 2500);

//     const completeTimer = setTimeout(() => {
//       onComplete?.();
//     }, 3000);

//     return () => {
//       clearTimeout(fadeTimer);
//       clearTimeout(completeTimer);
//     };
//   }, [onComplete]);

//   return (
//     <div
//       className={`fixed inset-0 z-[99999] flex items-center justify-center
//         bg-[#E7F4E5] transition-opacity duration-500
//         ${fadeOut ? "opacity-0 pointer-events-none" : "opacity-100"}`}
//     >
//       <div className="flex flex-col items-center justify-center">
//         <video
//           autoPlay
//           muted
//           loop
//           playsInline
//           preload="auto"
//           className="h-44 w-44 object-contain sm:h-56 sm:w-56 md:h-64 md:w-64"
//         >
//           <source src="/eatprotein-loader.mp4" type="video/mp4" />
//         </video>

//         <p className="mt-3 animate-pulse text-sm font-bold tracking-[0.25em] text-[#258440]">
//           LOADING...
//         </p>
//       </div>
//     </div>
//   );
// }



import { useEffect, useRef, useState } from "react";

// Soft fade on all four edges of the loader video
const EDGE_FADE =
  "linear-gradient(to right, transparent 0%, #000 12%, #000 88%, transparent 100%), " +
  "linear-gradient(to bottom, transparent 0%, #000 8%, #000 92%, transparent 100%)";

// Intro speed and limits. Raise LOADER_PLAYBACK_RATE for a shorter intro,
// or set it to 1 for the original speed.
const LOADER_PLAYBACK_RATE = 1.5; // 6.6 s video -> about 4.4 s
const LOADER_START_TIMEOUT_MS = 2500; // skip if not playing by then
const LOADER_MAX_MS = 6000; // never hide the site longer than this

export default function WebsiteLoader({ onComplete }) {
  const [fadeOut, setFadeOut] = useState(false);
  const videoRef = useRef(null);
  const completedRef = useRef(false);

  const finishLoading = () => {
    // Prevent the loader from completing multiple times
    if (completedRef.current) return;

    completedRef.current = true;
    setFadeOut(true);

    // Wait for fade-out animation to finish
    setTimeout(() => {
      onComplete?.();
    }, 500);
  };

  useEffect(() => {
    // Hard cap so the website is never hidden for long (the video is 6.6 s
    // long and plays at LOADER_PLAYBACK_RATE speed).
    const fallbackTimer = setTimeout(finishLoading, LOADER_MAX_MS);

    // On a slow connection, skip the intro if it has not started playing soon.
    const stallTimer = setTimeout(() => {
      const video = videoRef.current;
      if (!video || video.paused || video.currentTime === 0) finishLoading();
    }, LOADER_START_TIMEOUT_MS);

    return () => {
      clearTimeout(fallbackTimer);
      clearTimeout(stallTimer);
    };
  }, []);

  const applyPlaybackRate = () => {
    if (videoRef.current) videoRef.current.playbackRate = LOADER_PLAYBACK_RATE;
  };

  return (
    <div
      className={`fixed inset-0 z-[99999] flex items-center justify-center bg-white transition-opacity duration-500 ${
        fadeOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* HD logo animation (1080p, white background), contained so the
          full logo stays visible on portrait/mobile screens too */}
      <video
        ref={videoRef}
        src="/eatprotein-loader-hd.mp4"
        autoPlay
        muted
        playsInline
        preload="auto"
        onLoadedMetadata={applyPlaybackRate}
        onPlay={applyPlaybackRate}
        onEnded={finishLoading}
        onError={finishLoading}
        // 70% of the screen (30% smaller). The edge-fade mask hides the dark
        // hairline browsers can draw around a scaled <video>, and lets
        // elements entering from the frame edge fade in instead of being cut.
        style={{ WebkitMaskImage: EDGE_FADE, maskImage: EDGE_FADE, WebkitMaskComposite: "source-in", maskComposite: "intersect" }}
        className="h-[70%] w-[70%] border-0 bg-white object-contain object-center outline-none"
      />
    </div>
  );
}
