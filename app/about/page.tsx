"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Target, Eye, Heart, Sparkles, MessageSquare } from "lucide-react";
import { getWhatsAppLink } from "@/lib/utils";
import Image from "next/image";

export default function About() {
  const whatsappLink = getWhatsAppLink(
    "Hello OfofoLoaded Media, I'm interested in partnering with your agency. Let's talk."
  );

  const stats = [
    { value: "7+", label: "Years Experience" },
    { value: "150M+", label: "Total Digital Reach" },
    { value: "98%", label: "Satisfaction Rate" },
    { value: "24/7", label: "Client Support" }
  ];

  const values = [
    {
      icon: ShieldCheck,
      title: "Authentic Promotion",
      description: "We are strictly anti-bot. All campaigns are built on real audience engagement and organic placements."
    },
    {
      icon: Target,
      title: "Targeted Marketing",
      description: "We locate where your music style matches best, ensuring high retention streams from active listeners."
    },
    {
      icon: Heart,
      title: "Artist-First Deals",
      description: "Keep 100% of your royalties. We provide distribution and licensing support without taking your masters."
    }
  ];

  return (
    <div className="relative overflow-hidden w-full pb-20">
      {/* Background spotlights */}
      <div className="absolute top-[-5%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-[150px] pointer-events-none" />

      {/* Hero Header */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6"
          >
            About <span className="text-gradient-orange">OfofoLoaded Media</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg md:text-xl text-gray-custom leading-relaxed font-medium"
          >
            Promoter. Blogger. Advertiser. Music Distributor. Publisher. We are the ultimate catalysts for emerging and established musical talent across Africa and the globe.
          </motion.p>
        </div>
      </section>

      {/* Brand Journey */}
      <section className="py-16 px-6 relative max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h2 className="text-xs uppercase tracking-widest text-primary font-bold">Our Journey</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white">
              Bridging the Gap Between Music & Listeners
            </h3>
            <p className="text-gray-custom leading-relaxed">
              Established with the core vision of empowering independent creators, OfofoLoaded Media Inc. has evolved from a popular Nigerian music blog into an all-encompassing digital media agency. We recognized early that great music deserves great promotion, and built direct curator channels to bypass traditional industry gatekeepers.
            </p>
            <p className="text-gray-custom leading-relaxed">
              Whether you are an Afrobeats artist, Hip-Hop songwriter, or High-fidelity producer, our marketing strategies are tailored to generate organic momentum. We analyze, optimize, and distribute your releases to guarantee maximum streaming outputs.
            </p>
          </motion.div>

          {/* Visual card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[350px] sm:h-[450px] rounded-3xl overflow-hidden group border border-card-border shadow-2xl"
          >
            <Image
              src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&fit=crop&q=80"
              alt="Music Studio"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              unoptimized
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8 bg-card/85 backdrop-blur-md p-6 rounded-2xl border border-card-border">
              <Sparkles className="text-primary w-6 h-6 mb-2" />
              <p className="text-white font-bold text-lg mb-1">Empowering Independence</p>
              <p className="text-xs text-gray-custom">Keep 100% of your master assets while building your global empire.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-card/25 border-y border-card-border px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card border border-card-border rounded-3xl p-8 shadow-xl"
          >
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6">
              <Target className="w-6 h-6" />
            </div>
            <h4 className="text-2xl font-bold text-white mb-4">Our Mission</h4>
            <p className="text-gray-custom leading-relaxed">
              To supply independent music creators with the tools, distributions, advertisements, and publications required to scale their releases organically. We remove the clutter of label politics, putting artists in direct control of their career growth.
            </p>
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-card border border-card-border rounded-3xl p-8 shadow-xl"
          >
            <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary mb-6">
              <Eye className="w-6 h-6" />
            </div>
            <h4 className="text-2xl font-bold text-white mb-4">Our Vision</h4>
            <p className="text-gray-custom leading-relaxed">
              To become the global gold-standard platform for independent African and international artists, establishing a decentralized model of distribution and promotion that delivers results with transparent, organic data.
            </p>
          </motion.div>
        </div>
      </section>

      {/* About stats */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 bg-card border border-card-border rounded-3xl p-10 text-center">
          {stats.map((stat, index) => (
            <div key={index} className="space-y-2">
              <p className="text-3xl sm:text-5xl font-extrabold text-gradient-orange">{stat.value}</p>
              <p className="text-gray-custom text-xs sm:text-sm uppercase font-bold tracking-wider">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-xs uppercase tracking-widest text-primary font-bold mb-3">Our Principles</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white">Our Core Values</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((val, index) => {
            const Icon = val.icon;
            return (
              <div
                key={index}
                className="bg-card border border-card-border rounded-2xl p-8 hover:border-primary/20 transition-all duration-300 shadow-lg"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6">
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="text-xl font-bold text-white mb-3">{val.title}</h4>
                <p className="text-gray-custom text-sm leading-relaxed">{val.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Meet the Founder */}
      <section className="py-20 bg-card/30 border-t border-card-border px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-4 flex justify-center">
            <div className="relative w-48 h-48 sm:w-64 sm:h-64 rounded-2xl overflow-hidden bg-card border border-card-border shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&fit=crop&q=80"
                alt="Founder of OfofoLoaded Media"
                fill
                className="object-cover"
                unoptimized
              />
            </div>
          </div>
          <div className="md:col-span-8 space-y-4">
            <span className="text-primary text-xs uppercase font-bold tracking-widest">Leadership</span>
            <h3 className="text-3xl font-extrabold text-white">Founder & CEO</h3>
            <p className="text-gray-custom leading-relaxed">
              "We built OfofoLoaded Media to give independent artists the leverage they deserve. In today's digital age, streaming platforms have democratized access, but promotion remains the vital bridge. We provide that bridge with absolute transparency and commitment."
            </p>
            <div>
              <p className="text-white font-bold text-lg">OfofoLoaded Media Inc.</p>
              <p className="text-xs text-primary font-semibold uppercase tracking-wider">Chief Executive Officer</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 text-center max-w-4xl mx-auto px-6 mt-12">
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-6">
          Ready to Work With Us?
        </h2>
        <p className="text-gray-custom max-w-2xl mx-auto mb-10 text-base sm:text-lg">
          Let's discuss how we can partner up to boost your streaming numbers, distribute your music, and run targeted advertising.
        </p>
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center px-10 py-5 rounded-full text-lg font-bold bg-gradient-orange text-white hover:bg-gradient-orange-hover transition-colors shadow-2xl shadow-primary/30"
        >
          <MessageSquare className="mr-3 w-6 h-6" />
          Talk on WhatsApp
        </a>
      </section>
    </div>
  );
}
