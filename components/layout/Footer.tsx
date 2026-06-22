"use client";

import Link from "next/link";
import { Facebook, Instagram, Youtube, Send, MessageCircle } from "lucide-react";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-card border-t border-card-border mt-auto pt-16 pb-8 text-sm">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand Info */}
        <div className="space-y-4">
          <Link href="/" className="inline-block">
            <span className="font-extrabold text-2xl tracking-wider text-white">
              OFOFO<span className="text-primary">LOADED</span>
            </span>
          </Link>
          <p className="text-gray-custom leading-relaxed">
            OfofoLoaded Media Inc. is Africa's premier music promotion, distribution, and digital marketing agency. Elevating independent artists to global stages.
          </p>
          <div className="flex space-x-4 pt-2">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-background flex items-center justify-center border border-card-border hover:border-primary text-gray-custom hover:text-white transition-all"
              aria-label="Facebook"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-background flex items-center justify-center border border-card-border hover:border-primary text-gray-custom hover:text-white transition-all"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-background flex items-center justify-center border border-card-border hover:border-primary text-gray-custom hover:text-white transition-all"
              aria-label="YouTube"
            >
              <Youtube className="w-4 h-4" />
            </a>
            <a
              href="https://wa.me/2348137156830"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-background flex items-center justify-center border border-card-border hover:border-primary text-gray-custom hover:text-white transition-all"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold text-base mb-4 tracking-wider uppercase text-xs">Quick Links</h3>
          <ul className="space-y-2.5">
            <li>
              <Link href="/" className="text-gray-custom hover:text-white transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="text-gray-custom hover:text-white transition-colors">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/portfolio" className="text-gray-custom hover:text-white transition-colors">
                Portfolio
              </Link>
            </li>
            <li>
              <Link href="/blog" className="text-gray-custom hover:text-white transition-colors">
                Blog & News
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-gray-custom hover:text-white transition-colors">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Featured Services Links */}
        <div>
          <h3 className="text-white font-semibold text-base mb-4 tracking-wider uppercase text-xs">Top Services</h3>
          <ul className="space-y-2.5">
            <li>
              <Link href="/services/spotify-playlist-promotion" className="text-gray-custom hover:text-white transition-colors">
                Spotify Promotion
              </Link>
            </li>
            <li>
              <Link href="/services/apple-music-editorial-playlist-pitching" className="text-gray-custom hover:text-white transition-colors">
                Apple Music Pitching
              </Link>
            </li>
            <li>
              <Link href="/services/digital-music-distribution" className="text-gray-custom hover:text-white transition-colors">
                Music Distribution
              </Link>
            </li>
            <li>
              <Link href="/services/music-publishing" className="text-gray-custom hover:text-white transition-colors">
                Publishing Administration
              </Link>
            </li>
            <li>
              <Link href="/services/pr-campaigns" className="text-gray-custom hover:text-white transition-colors">
                PR & Media Campaigns
              </Link>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-white font-semibold text-base mb-4 tracking-wider uppercase text-xs">Newsletter</h3>
          <p className="text-gray-custom leading-relaxed mb-4">
            Subscribe to get music marketing insights, industry tips, and special promotional offers.
          </p>
          <form onSubmit={handleSubscribe} className="flex">
            <input
              type="email"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 bg-background border border-card-border rounded-l-md px-3 py-2 text-white focus:outline-none focus:border-primary text-sm"
            />
            <button
              type="submit"
              className="bg-primary hover:bg-primary-hover text-white px-4 rounded-r-md transition-colors"
              aria-label="Subscribe"
            >
              {subscribed ? "Done" : <Send className="w-4 h-4" />}
            </button>
          </form>
          {subscribed && (
            <p className="text-secondary text-xs mt-2">Thanks for subscribing!</p>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 border-t border-card-border mt-12 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-gray-custom gap-4">
        <div>
          © 2026 OfofoLoaded Media Inc. All Rights Reserved.
        </div>
        <div className="flex space-x-6">
          <Link href="/privacy-policy" className="hover:text-white transition-colors">
            Privacy Policy
          </Link>
          <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
            Terms & Conditions
          </Link>
        </div>
        <div>
          Designed & Developed by{" "}
          <a
            href="https://www.visioreach.co"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline hover:text-secondary transition-all font-semibold"
          >
            VisioReach Concepts
          </a>
        </div>
      </div>
    </footer>
  );
}
