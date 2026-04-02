"use client";

import { Button } from "@/components/ui/button";
import { Navbar } from "./Navbar";
import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section className="bg-background relative w-full overflow-hidden flex flex-col items-center">
      {/* Navbar */}
      <Navbar />

      {/* Main Hero */}
      <div className="flex flex-col items-center pt-20 px-4 w-full max-w-5xl">
        <motion.h1
          initial={{ opacity: 0, y: 50, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="text-[120px] md:text-[230px] font-normal leading-[1.02] tracking-[-0.024em] text-transparent bg-clip-text text-center select-none"
          style={{
            fontFamily: "'General Sans', sans-serif",
            backgroundImage:
              "linear-gradient(223deg, #E8E8E9 0%, #3A7BBF 104.15%)",
          }}
        >
          Grow
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 0.8, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-hero-sub text-center text-lg leading-8 max-w-md mt-4"
        >
          The most powerful AI ever deployed
          <br />
          in talent acquisition
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-8 mb-[66px]"
        >
          <Button
            variant="heroSecondary"
            className="px-[29px] py-[24px] text-lg hover:scale-105 transition-transform duration-300"
          >
            Schedule a Consult
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
