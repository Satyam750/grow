"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

const BRANDS = [
  { name: "Vortex", letter: "V" },
  { name: "Nimbus", letter: "N" },
  { name: "Prysma", letter: "P" },
  { name: "Cirrus", letter: "C" },
  { name: "Kynder", letter: "K" },
  { name: "Halcyn", letter: "H" },
];

export function SocialProofSection() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let rAFId: number;

    const FADE_DURATION = 0.5;

    const updateOpacity = () => {
      if (!video) return;

      const currentTime = video.currentTime;
      const duration = video.duration || 10;

      let newOpacity = 1;

      // Fade in over 0.5s at the start
      if (currentTime < FADE_DURATION) {
        newOpacity = currentTime / FADE_DURATION;
      }
      // Fade out over 0.5s at the end
      else if (currentTime > duration - FADE_DURATION) {
        newOpacity = (duration - currentTime) / FADE_DURATION;
      }

      // Constrain opacity between 0 and 1
      video.style.opacity = Math.max(0, Math.min(1, newOpacity)).toString();

      rAFId = requestAnimationFrame(updateOpacity);
    };

    const handlePlay = () => {
      rAFId = requestAnimationFrame(updateOpacity);
    };

    const handleEnded = () => {
      if (video) {
        video.style.opacity = "0";
        setTimeout(() => {
          video.currentTime = 0;
          video.play().catch(() => {});
        }, 100);
      }
    };

    video.addEventListener("play", handlePlay);
    video.addEventListener("ended", handleEnded);

    // Initial check in case it's already playing
    if (!video.paused) {
      rAFId = requestAnimationFrame(updateOpacity);
    }

    return () => {
      cancelAnimationFrame(rAFId);
      video.removeEventListener("play", handlePlay);
      video.removeEventListener("ended", handleEnded);
    };
  }, []);

  return (
    <section className="relative w-full overflow-hidden">
      <video
        ref={videoRef}
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260308_114720_3dabeb9e-2c39-4907-b747-bc3544e2d5b7.mp4"
        autoPlay
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
        style={{ opacity: 0, transition: "opacity 0.1s linear" }}
      />

      <div className="absolute inset-0 bg-linear-to-b from-background via-transparent to-background z-0 pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center pt-16 pb-24 px-4 gap-20 w-full">
        <div className="h-40 w-full" />

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full max-w-5xl flex flex-col md:flex-row items-center gap-8 md:gap-16 overflow-hidden"
        >
          <div className="text-foreground/50 text-sm whitespace-nowrap shrink-0 text-center md:text-left">
            Relied on by brands <br className="hidden md:block" />
            across the globe
          </div>

          <div className="flex-1 w-full overflow-hidden relative drop-shadow-lg mask-[linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <div className="flex animate-marquee whitespace-nowrap gap-16 w-max items-center">
              {[...BRANDS, ...BRANDS].map((brand, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="liquid-glass w-6 h-6 rounded-lg flex items-center justify-center shrink-0">
                    <span className="text-[10px] font-bold text-foreground">
                      {brand.letter}
                    </span>
                  </div>
                  <span className="text-base font-semibold text-foreground">
                    {brand.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
