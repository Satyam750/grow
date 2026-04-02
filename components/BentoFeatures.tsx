import { Activity, Cpu, Globe, Zap } from "lucide-react";
import React from "react";

const BentoFeatures = () => {
  return (
    <section className="py-20 px-8 w-full h-screen flex flex-col gap-5 ">
      <div id="sec-1" className="w-full h-[20vw] flex gap-5">
        <div className="w-4/6 h-full bg-[#191921] backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl">
          <div className="p-10 w-3/4">
            <Cpu className="text-tertiary w-12 h-12 mb-6" />
            <h1>Neural Pipeline Optimization</h1>
            <p>
              Our proprietary AI models analyze candidate intent and technical
              velocity to surface the top 0.1% before they even hit the market.
            </p>
          </div>
        </div>
        <div className="w-2/6 h-full bg-[#191921] backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl">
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
        <div className="w-2/6 h-full bg-[#191921] backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl">
          <div className="p-10 w-full">
            <Activity className="text-tertiary w-12 h-12 mb-6" />
            <h1>Neural Pipeline Optimization</h1>
            <p>
              Our proprietary AI models analyze candidate intent and technical
              velocity to surface the top 0.1% before they even hit the market.
            </p>
          </div>
        </div>
        <div className="w-4/6 h-full bg-[#191921] backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl">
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
