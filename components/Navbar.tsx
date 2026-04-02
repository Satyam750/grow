"use client";

import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = ["Features", "Solutions", "Plans", "Learning"];

export function Navbar() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="w-full flex flex-col">
      <nav className="w-full py-5 px-8 flex flex-row justify-between items-center">
        {/* Left logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <div className="w-4 h-4 bg-white rounded-sm" />
          </div>
          <span className="text-xl font-bold tracking-tight font-display">
            Grow
          </span>
        </div>

        {/* Center */}
        <div className="hidden md:flex items-center gap-2">
          {navItems.map((item, index) => (
            <div
              key={item}
              className="relative px-3 py-2 cursor-pointer"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <AnimatePresence>
                {hoveredIndex === index && (
                  <motion.div
                    layoutId="nav-hover"
                    className="absolute inset-0 bg-white/10 rounded-full"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  />
                )}
              </AnimatePresence>
              <button className="relative z-10 flex items-center gap-1 text-foreground/90 text-base transition-colors">
                {item}
                {(item === "Features" || item === "Learning") && (
                  <ChevronDown className="w-4 h-4 opacity-70" />
                )}
              </button>
            </div>
          ))}
        </div>

        {/* Right */}
        <div className="flex items-center">
          <Button
            variant="heroSecondary"
            size="sm"
            className="rounded-full px-4 py-2"
          >
            Sign Up
          </Button>
        </div>
      </nav>

      {/* Divider */}
      <div className="mt-[3px] w-full h-px bg-gradient-to-r from-transparent via-foreground/20 to-transparent" />
    </div>
  );
}
