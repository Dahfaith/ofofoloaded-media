"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, MessageSquare, Play, Sparkles, Star } from "lucide-react";
import { motion } from "framer-motion";
import { services, stats, generalFaqs } from "@/lib/data";
import { getWhatsAppLink } from "@/lib/utils";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import PartnerMarquee from "@/components/ui/PartnerMarquee";
import TestimonialSlider from "@/components/ui/TestimonialSlider";
import FAQAccordion from "@/components/ui/FAQAccordion";

export default function Home() {
  const whatsappHeroLink = getWhatsAppLink(
    "Hello OfofoLoaded Media, I'm interested in starting a music promotion campaign. Let's discuss."
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const }
    }
  };

  // We display only 6 featured services on homepage
  const featuredServices = services.slice(0, 6);

  return (
    <div className="relative overflow-hidden w-full">
      {/* Background spotlights */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[150px] pointer-events-none" />
      <div className="absolute top-[40%] right-[-10%] w-[50%] h-[50%] rounded-full bg-secondary/5 blur-[150px] pointer-events-none" />

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-32 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 bg-card border border-card-border px-4 py-2 rounded-full mb-6"
          >
            <Sparkles className="w-4 h-4 text-primary animate-pulse" />
            <span className="text-xs font-semibold tracking-wider uppercase text-white/90">
              Rank #1 on music charts
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-6 max-w-5xl mx-auto leading-tight"
          >
            Elevate Your Music Career With{" "}
            <span className="text-gradient-orange">OfofoLoaded Media Inc.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-custom max-w-3xl mx-auto mb-10 leading-relaxed font-medium"
          >
            Africa's leading music promotion, publishing, and digital marketing agency. We pitch to editorial playlists, distribute worldwide, and run viral PR campaigns to grow your audience organically.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/services"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full text-base font-bold bg-gradient-orange text-white hover:bg-gradient-orange-hover transition-all duration-300 shadow-xl shadow-primary/20 hover:scale-105 group"
            >
              View Services
              <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href={whatsappHeroLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full text-base font-bold bg-card border border-card-border hover:border-primary text-white transition-all duration-300 hover:scale-105"
            >
              <MessageSquare className="mr-2.5 w-5 h-5 text-primary" />
              Chat on WhatsApp
            </a>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 bg-card border border-card-border rounded-3xl p-8 sm:p-12 shadow-2xl relative z-10">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center flex flex-col justify-center items-center">
                <AnimatedCounter value={stat.value} />
                <span className="text-gray-custom text-xs sm:text-sm font-semibold tracking-wider uppercase mt-3">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Marquee */}
      <PartnerMarquee />

      {/* Featured Services Section */}
      <section className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-xs uppercase tracking-widest text-primary font-bold mb-3">Our Core Expertise</h2>
            <h3 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Featured Music Promotion Services
            </h3>
            <p className="text-gray-custom max-w-2xl mx-auto mt-4 text-base sm:text-lg">
              Unlock the metrics you deserve. Choose from our targeted promotion campaigns designed to push your tracks to viral limits.
            </p>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {featuredServices.map((service) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.id}
                  variants={itemVariants}
                  className="glass-card rounded-2xl p-8 flex flex-col justify-between h-[360px]"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h4 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                      {service.title}
                    </h4>
                    <p className="text-gray-custom text-sm leading-relaxed line-clamp-3">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-card-border mt-6 flex items-center justify-between">
                    <span className="text-primary text-xs uppercase tracking-widest font-bold">
                      From {service.pricing.basic.price}
                    </span>
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center text-white hover:text-primary transition-colors text-sm font-semibold group"
                    >
                      Learn More
                      <ArrowUpRight className="ml-1 w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center text-primary hover:text-white transition-colors font-bold text-lg group"
            >
              See All 16 Music Services
              <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Pitch Banner */}
      <section className="py-20 bg-gradient-to-r from-primary/10 to-transparent border-y border-card-border px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="max-w-2xl">
            <h3 className="text-2xl sm:text-4xl font-extrabold text-white mb-4">
              Get Your Music Heard Worldwide
            </h3>
            <p className="text-gray-custom leading-relaxed">
              We distribute your tracks to Apple Music, Spotify, Audiomack, Boomplay, TikTok, and 150+ other digital music stores. Keep 100% of your earnings and absolute control over your master files.
            </p>
          </div>
          <Link
            href="/services/digital-music-distribution"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full text-base font-bold bg-gradient-orange text-white hover:bg-gradient-orange-hover transition-colors shadow-lg shadow-primary/20 shrink-0"
          >
            Start Distribution
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Testimonials Slider Section */}
      <section className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-xs uppercase tracking-widest text-primary font-bold mb-3">Artist Feedback</h2>
            <h3 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              What Top Creators Say About Us
            </h3>
          </div>
          <TestimonialSlider />
        </div>
      </section>

      {/* FAQs Section */}
      <section className="py-24 px-6 bg-card/10 border-t border-card-border">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-xs uppercase tracking-widest text-primary font-bold mb-3">Got Questions?</h2>
            <h3 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Frequently Asked Questions
            </h3>
          </div>
          <FAQAccordion items={generalFaqs} />
        </div>
      </section>

      {/* Large WhatsApp CTA Footer Banner */}
      <section className="py-24 px-6 relative text-center bg-card border-t border-card-border overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,122,0,0.08)_0%,transparent_60%)] pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10">
          <h2 className="text-4xl sm:text-6xl font-extrabold text-white mb-6">
            Ready to Take the Next Big Step?
          </h2>
          <p className="text-gray-custom max-w-2xl mx-auto mb-10 text-base sm:text-lg">
            Let's design a custom promotional rollout that aligns with your release dates. Chat with our booking manager directly on WhatsApp.
          </p>
          <a
            href={whatsappHeroLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-10 py-5 rounded-full text-lg font-bold bg-gradient-orange text-white hover:bg-gradient-orange-hover transition-colors shadow-2xl shadow-primary/30"
          >
            <MessageSquare className="mr-3 w-6 h-6" />
            Launch WhatsApp Campaign
          </a>
        </div>
      </section>
    </div>
  );
}
