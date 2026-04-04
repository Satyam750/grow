"use client";
import React from "react";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="w-full bg-[#191921] py-20 border-t border-outline-variant/5 overflow-hidden">
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={{
          visible: { transition: { staggerChildren: 0.1 } },
          hidden: {}
        }}
        className="grid grid-cols-5 gap-12 px-12  max-w-7xl mx-auto"
      >
        <motion.div 
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0 }
          }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="col-span-1"
        >
          <span className="text-xl font-bold">Grow</span>
          <p className="text-gray-400 text-sm leading-relaxed">
            Defining the next generation of human-AI synergy in the workplace.
          </p>
        </motion.div>
        {[
          { title: "Product", links: ["Features", "Pricing", "API"] },
          { title: "Company", links: ["About Us", "Careers", "Press"] },
          { title: "Resources", links: ["Documentation", "Security", "Blog"] },
          { title: "Legal", links: ["Privacy", "Terms"] },
        ].map((item) => (
          <motion.div 
            key={item.title}
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0 }
            }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h3 className="text-sm uppercase tracking-wide font-bold text-[#81ecff]">
              {item.title}
            </h3>
            <ul>
              {item.links.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>
      <div className="max-w-7xl mx-auto px-12 pt-12 mt-20 border-t border-[#48474f]/20 text-center">
        <p className="text-sm opacity-60 text-gray-400">
          © 2024 Grow AI. Luminous Depth Engineering.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
