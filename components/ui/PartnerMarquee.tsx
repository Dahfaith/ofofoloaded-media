"use client";

import { motion } from "framer-motion";

const partnerLogos = [
  { name: "Spotify", color: "#1DB954" },
  { name: "Apple Music", color: "#FC3C44" },
  { name: "Audiomack", color: "#FFA200" },
  { name: "Boomplay", color: "#00E5FF" },
  { name: "YouTube Music", color: "#FF0000" },
  { name: "Tidal", color: "#00FFC4" },
  { name: "Pandora", color: "#0051FF" },
  { name: "UnitedMasters", color: "#FFFFFF" }
];

export default function PartnerMarquee() {
  // Double the list to create a seamless infinite scroll loop
  const doubleLogos = [...partnerLogos, ...partnerLogos, ...partnerLogos];

  return (
    <section className="py-12 bg-card/30 border-y border-card-border overflow-hidden relative w-full select-none">
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />
      
      <div className="max-w-7xl mx-auto px-6 mb-6 text-center">
        <p className="text-xs uppercase tracking-widest text-primary font-bold">
          Partnered Platforms & Networks
        </p>
      </div>

      <div className="flex w-max">
        <motion.div
          className="flex space-x-12 sm:space-x-20 px-4 items-center"
          animate={{ x: [0, -1000] }}
          transition={{
            ease: "linear",
            duration: 25,
            repeat: Infinity,
          }}
        >
          {doubleLogos.map((logo, index) => (
            <div
              key={index}
              className="flex items-center space-x-2 font-bold text-xl sm:text-2xl text-gray-custom/50 hover:text-white transition-all cursor-pointer group"
            >
              <span 
                className="w-2.5 h-2.5 rounded-full opacity-40 group-hover:opacity-100 transition-opacity" 
                style={{ backgroundColor: logo.color }}
              />
              <span className="tracking-tight uppercase font-extrabold group-hover:scale-105 transition-transform duration-300">
                {logo.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
