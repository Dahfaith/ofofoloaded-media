"use client";

import { useState } from "react";
import { services } from "@/lib/data";
import { ArrowUpRight, Check, Sparkles, MessageSquare } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { getWhatsAppLink } from "@/lib/utils";

const categories = [
  { id: "all", label: "All Services" },
  { id: "streaming", label: "Streaming Promo" },
  { id: "distribution", label: "Distribution & Admin" },
  { id: "marketing", label: "PR & Marketing" },
  { id: "ads", label: "Paid Advertising" }
];

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredServices = activeCategory === "all"
    ? services
    : services.filter(s => s.category === activeCategory);

  return (
    <div className="relative overflow-hidden w-full pb-20">
      {/* Background glow */}
      <div className="absolute top-[-5%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-[150px] pointer-events-none" />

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
              16 Complete Music Services
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6"
          >
            Tailored <span className="text-gradient-orange">Music Packages</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg md:text-xl text-gray-custom leading-relaxed font-medium"
          >
            From pitching official playlists to managing global distribution and running high-conversion ads, we handle the promo so you can make the music.
          </motion.p>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="px-6 mb-12">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-3 rounded-full text-sm font-semibold border transition-all duration-300 ${
                activeCategory === cat.id
                  ? "bg-primary border-primary text-white shadow-lg shadow-primary/25"
                  : "bg-card border-card-border text-gray-custom hover:border-gray-custom/30 hover:text-white"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Services Grid */}
      <section className="px-6 max-w-7xl mx-auto min-h-[500px]">
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service) => {
              const Icon = service.icon;
              const orderLink = getWhatsAppLink(
                `Hello OfofoLoaded Media, I'm interested in your ${service.title} package. I'd like to proceed.`
              );

              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  key={service.id}
                  className="glass-card rounded-2xl p-8 flex flex-col justify-between h-[380px] relative group"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">
                      {service.title}
                    </h3>
                    <p className="text-gray-custom text-sm leading-relaxed line-clamp-3 mb-6">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="space-y-4 pt-6 border-t border-card-border mt-auto">
                    <div className="flex items-center justify-between text-xs text-gray-custom uppercase font-bold tracking-widest">
                      <span>Basic Package</span>
                      <span className="text-primary font-extrabold">{service.pricing.basic.price}</span>
                    </div>
                    <div className="flex gap-3">
                      <a
                        href={orderLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center px-4 py-2.5 rounded-full text-xs font-bold bg-gradient-orange text-white hover:bg-gradient-orange-hover transition-colors shadow-md shadow-primary/15"
                      >
                        Order Now
                      </a>
                      <Link
                        href={`/services/${service.slug}`}
                        className="flex-1 inline-flex items-center justify-center px-4 py-2.5 rounded-full text-xs font-semibold bg-background border border-card-border text-white hover:border-gray-custom/30 hover:bg-card transition-colors"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Dynamic consulting CTA */}
      <section className="py-20 text-center max-w-4xl mx-auto px-6 mt-16">
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-6">
          Unsure Which Package Suits Your Song?
        </h2>
        <p className="text-gray-custom max-w-2xl mx-auto mb-10 text-base sm:text-lg">
          Let's run a free release audit. Our team will listen to your track and recommend the best marketing rollout.
        </p>
        <a
          href={getWhatsAppLink(
            "Hello OfofoLoaded Media, I would like to get a free release audit for my upcoming single."
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center px-10 py-5 rounded-full text-lg font-bold bg-gradient-orange text-white hover:bg-gradient-orange-hover transition-colors shadow-2xl shadow-primary/30"
        >
          <MessageSquare className="mr-3 w-6 h-6" />
          Request Free Audit
        </a>
      </section>
    </div>
  );
}
