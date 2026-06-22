"use client";

import { motion } from "framer-motion";
import { portfolioItems } from "@/lib/data";
import { Sparkles, ArrowRight, MessageSquare, Flame } from "lucide-react";
import { getWhatsAppLink } from "@/lib/utils";
import Image from "next/image";

export default function Portfolio() {
  const whatsappCTA = getWhatsAppLink(
    "Hello OfofoLoaded Media, I looked at your portfolio and I would like to get a similar promo campaign set up for my music. Let's get started."
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  return (
    <div className="relative overflow-hidden w-full pb-20">
      {/* Background spotlights */}
      <div className="absolute top-[-5%] right-[-10%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-[150px] pointer-events-none" />

      {/* Header */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center space-x-2 bg-card border border-card-border px-4 py-2 rounded-full mb-6"
          >
            <Sparkles className="w-4 h-4 text-primary animate-pulse" />
            <span className="text-xs font-semibold tracking-wider uppercase text-white/90">
              Proven Streaming Growth
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6"
          >
            Artist <span className="text-gradient-orange">Success Stories</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg md:text-xl text-gray-custom leading-relaxed font-medium"
          >
            Explore results from some of our recent digital marketing, editorial pitching, and playlist promotion campaigns. Real numbers, real listeners.
          </motion.p>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-12 px-6 max-w-7xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {portfolioItems.map((item) => (
            <motion.div
              key={item.id}
              variants={cardVariants}
              className="bg-card border border-card-border rounded-3xl overflow-hidden hover:border-primary/20 transition-all duration-500 shadow-2xl flex flex-col group"
            >
              {/* Artwork wrapper with Hover Zoom */}
              <div className="relative h-[250px] sm:h-[320px] w-full overflow-hidden">
                <Image
                  src={item.artwork}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-750 group-hover:scale-105"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/25 to-transparent" />
                <span className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-md">
                  {item.category}
                </span>
              </div>

              {/* Campaign Content */}
              <div className="p-8 flex-grow flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <span className="text-xs uppercase text-primary font-bold tracking-widest block">
                    {item.artist}
                  </span>
                  <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-custom text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Metrics Comparison */}
                <div className="grid grid-cols-2 gap-4 bg-background border border-card-border/60 rounded-2xl p-4">
                  <div className="text-center md:text-left">
                    <span className="text-xs text-gray-custom font-semibold uppercase tracking-wider block">
                      Before Campaign
                    </span>
                    <span className="text-white text-sm font-bold block mt-1 line-through opacity-60">
                      {item.metricBefore}
                    </span>
                  </div>
                  <div className="text-center md:text-left border-l border-card-border/60 pl-4">
                    <span className="text-xs text-secondary font-bold uppercase tracking-wider flex items-center justify-center md:justify-start gap-1">
                      <Flame className="w-3.5 h-3.5 text-secondary animate-pulse" />
                      After Campaign
                    </span>
                    <span className="text-gradient-orange text-base font-extrabold block mt-1">
                      {item.metricAfter}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Portfolio Callout CTA */}
      <section className="py-20 text-center max-w-4xl mx-auto px-6 mt-12">
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-6">
          Ready to Write Your Success Story?
        </h2>
        <p className="text-gray-custom max-w-2xl mx-auto mb-10 text-base sm:text-lg">
          Our campaign strategies are highly reproducible. Reach out to coordinate your track rollout today and hit organic streams target.
        </p>
        <a
          href={whatsappCTA}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center px-10 py-5 rounded-full text-lg font-bold bg-gradient-orange text-white hover:bg-gradient-orange-hover transition-colors shadow-2xl shadow-primary/30"
        >
          <MessageSquare className="mr-3 w-6 h-6" />
          Request a Custom Campaign
        </a>
      </section>
    </div>
  );
}
