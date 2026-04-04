"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HeroSection } from "./HeroSection";
import { SocialProofSection } from "./SocialProofSection";
import MagicRings from "./MagicRings";
import BentoFeatures from "./BentoFeatures";
import GetAccess from "./GetAccess";
import Footer from "./Footer";

const Home = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200); // reduced loader time
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full flex-col min-h-screen bg-background overflow-hidden">
      <AnimatePresence>
        {loading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="flex flex-col items-center gap-4"
            >
              <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center animate-pulse">
                <div className="w-6 h-6 bg-white rounded-md" />
              </div>
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-foreground tracking-widest text-sm font-medium uppercase"
              >
                Initializing
              </motion.span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="w-full h-full ">
        {!loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="w-full flex flex-col items-center"
          >
            <HeroSection />
            <SocialProofSection />
            <BentoFeatures />
            <GetAccess />
            <Footer />

            {/* <div className="w-full flex justify-center py-20 bg-background overflow-hidden relative h-screen">
              <MagicRings color="#E8E8E9" colorTwo="#3A7BBF" />
              <div>
                <h1 className="font-extrabold text-9xl text-yellow-500">Sam</h1>
              </div>
            </div> */}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Home;
