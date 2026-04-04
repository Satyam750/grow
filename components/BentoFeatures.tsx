"use client";
import { Activity, Cpu, Globe, Zap } from "lucide-react";
import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const BentoFeatures = () => {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const boxes = containerRef.current?.querySelectorAll(".bento-box");

      if (boxes && boxes.length > 0) {
        gsap.fromTo(
          boxes,
          { y: 100, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 80%",
              end: "bottom 20%",
            },
          },
        );
      }
    },
    { scope: containerRef },
  );

  return (
    <section
      ref={containerRef}
      className="py-20 px-8 w-full flex flex-col gap-5 overflow-hidden"
    >
      <div id="sec-1" className="w-full h-[20vw] flex gap-5">
        <div className="bento-box w-4/6 h-full bg-[#191921] backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl">
          <div className="p-10 w-3/4">
            <Cpu className="text-tertiary w-12 h-12 mb-6" />
            <h1>Neural Pipeline Optimization</h1>
            <p>
              Our proprietary AI models analyze candidate intent and technical
              velocity to surface the top 0.1% before they even hit the market.
            </p>
          </div>
        </div>
        <div className="bento-box w-2/6 h-full bg-[#191921] backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl">
          <div className="p-10 w-full">
            <Zap className="text-tertiary w-12 h-12 mb-6" />
            <h1>Neural Pipeline Optimization</h1>
            <p>
              Our proprietary AI models analyze candidate intent and technical
              velocity to surface the top 0.1% before they even hit the market.
            </p>
          </div>
        </div>
      </div>
      <div id="sec-2" className="w-full h-[20vw] flex gap-5">
        <div className="bento-box w-2/6 h-full bg-[#191921] backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl">
          <div className="p-10 w-full">
            <Activity className="text-tertiary w-12 h-12 mb-6" />
            <h1>Neural Pipeline Optimization</h1>
            <p>
              Our proprietary AI models analyze candidate intent and technical
              velocity to surface the top 0.1% before they even hit the market.
            </p>
          </div>
        </div>
        <div className="bento-box w-4/6 h-full bg-[#191921] backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl">
          <div className="p-10 w-3/4">
            <Globe className="text-tertiary w-12 h-12 mb-6" />
            <h1>Neural Pipeline Optimization</h1>
            <p>
              Our proprietary AI models analyze candidate intent and technical
              velocity to surface the top 0.1% before they even hit the market.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BentoFeatures;
