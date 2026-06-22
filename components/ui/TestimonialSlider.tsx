"use client";

import { useState } from "react";
import { testimonials } from "@/lib/data";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function TestimonialSlider() {
  const [index, setIndex] = useState(0);

  const prevStep = () => {
    setIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const nextStep = () => {
    setIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const active = testimonials[index];

  return (
    <div className="relative max-w-4xl mx-auto px-6 py-12 bg-card border border-card-border rounded-3xl overflow-hidden shadow-2xl">
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 md:gap-12 min-h-[300px]">
        {/* Artist Image Wrapper */}
        <div className="relative w-28 h-28 md:w-40 md:h-40 flex-shrink-0">
          <div className="absolute inset-0 rounded-full bg-gradient-orange p-1">
            <div className="w-full h-full relative rounded-full overflow-hidden bg-card">
              <Image
                src={active.image}
                alt={active.name}
                fill
                className="object-cover"
                unoptimized // Use standard images for local dev testing
              />
            </div>
          </div>
          <span className="absolute -bottom-2 -right-2 bg-primary text-white rounded-full p-2 text-xs font-bold shadow-md">
            Artists
          </span>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col text-center md:text-left justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              {/* Stars */}
              <div className="flex justify-center md:justify-start space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < active.rating ? "text-secondary fill-secondary" : "text-gray-custom/30"
                    }`}
                  />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-lg md:text-xl font-medium italic text-white/90 leading-relaxed">
                "{active.text}"
              </blockquote>

              {/* Bio */}
              <div>
                <cite className="not-italic font-bold text-white text-base block">
                  {active.name}
                </cite>
                <span className="text-primary text-xs uppercase font-bold tracking-widest mt-0.5 block">
                  {active.role}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Nav Controls */}
          <div className="flex justify-center md:justify-start space-x-4 mt-8">
            <button
              onClick={prevStep}
              className="w-10 h-10 rounded-full border border-card-border hover:border-primary bg-background text-gray-custom hover:text-white flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-primary"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextStep}
              className="w-10 h-10 rounded-full border border-card-border hover:border-primary bg-background text-gray-custom hover:text-white flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-primary"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
