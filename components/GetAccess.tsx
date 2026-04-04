"use client";
import React from "react";
import { motion } from "framer-motion";

const GetAccess = () => {
  return (
    <section className="w-full px-10 pb-20 overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="bg-[#191921] w-full h-[50vh] flex justify-center rounded-2xl"
      >
        <div className="py-10 flex flex-col gap-10 items-center justify-center">
          <div className="text-5xl font-bold flex flex-col gap-3">
            <h1>Ready to evolve your</h1>
            <h2 className="text-blue-400">talent ecosystem?</h2>
          </div>
          <p className="text-gray-400 text-lg flex flex-col items-center ">
            Join the next generation of talent intelligence. Request early
            <span> access to the Grow platform.</span>
          </p>

          <button className="bg-primary text-white px-6 py-3 rounded-lg">
            Get Early Access
          </button>
        </div>
      </motion.div>
    </section>
  );
};

export default GetAccess;
