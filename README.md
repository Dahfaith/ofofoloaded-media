# OfofoLoaded Media Inc. Website

A premium, modern, responsive music promotion agency website built for **OfofoLoaded Media Inc.** using the latest Next.js 15 framework, TypeScript, Tailwind CSS, Framer Motion, and Lucide Icons.

This website is styled with a luxury dark theme, subtle hover cursor glow spotlights, responsive layouts for all viewport sizes (mobile, tablet, desktop), and seamless integrations that guide leads directly into pre-filled WhatsApp conversations.

---

## 🚀 Live Demo & Repository
- **GitHub Repository:** `https://github.com/[YOUR-USERNAME]/ofofoloaded-media` (Replace with your actual GitHub link)
- **Deployment Platform:** Vercel

---

## 🛠️ Tech Stack & Libraries
- **Framework:** Next.js 15 (App Router, Server-side rendering & Static parameters optimization)
- **Programming Language:** TypeScript
- **Styling:** Tailwind CSS (configured via modern CSS custom properties and theme tags)
- **Animations:** Framer Motion (Scroll reveal, hover staggers, carousel sliding)
- **Icons:** Lucide React
- **Forms:** React Hook Form (validations and dynamic WhatsApp compilation)
- **Fonts:** Geist Sans & Geist Mono (optimized by `next/font`)
- **SEO & Sitemap:** Built-in Metadata API with dynamic sitemaps and search bots protocols

---

## ✨ Primary Features
1. **Direct WhatsApp Integration:**
   - There is no dashboard or checkout system. Every call-to-action ("Order Now" or "Chat on WhatsApp") redirects users directly to WhatsApp with unique, pre-filled text details depending on the chosen service.
   - Example: *"Hello OfofoLoaded Media, I'm interested in your Spotify Playlist Promotion package. I'd like to proceed."*
2. **Interactive Lead Form:**
   - The contact page form compiles your name, email, target service, and custom message, and redirects you directly to WhatsApp with the fields structured.
3. **16 Premium Music Services:**
   - Categorized grids (Streaming, Distribution, PR & Marketing, PPC Ads) with dedicated dynamic single pages detailing inclusions, prices, FAQs, and benefits.
4. **Case Studies Portfolio:**
   - High-fidelity visual grid demonstrating before-and-after campaign streaming metrics.
5. **Polished Micro-interactions:**
   - Custom pointer spotlight glow that tracks the client's mouse coordinate.
   - Smooth numerical counting increments when statistics appear in view.
   - Infinite marquee displaying music streaming partner platforms.
6. **Robust Search & Blog Filters:**
   - Modern editorial layout with tags and text inputs filtering search results instantly.

---

## ⚙️ Local Development Setup

To run this application locally on your computer:

### 1. Prerequisites
Ensure you have **Node.js** (v18.17.0 or higher) and **npm** installed on your system.

### 2. Clone the Repository
```bash
git clone https://github.com/[YOUR-USERNAME]/ofofoloaded-media.git
cd ofofoloaded-media
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Start the Dev Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to inspect the application.

---

## 📦 Deployment Guide

### Deploying to Vercel via GitHub (Recommended)
Vercel is the official hosting platform for Next.js and automatically handles builds, asset caching, and dynamic scaling. Follow these steps:

1. **Push your code to GitHub:**
   - Create a new repository on your GitHub account (e.g., `ofofoloaded-media`).
   - Push your local code:
     ```bash
     git init
     git add .
     git commit -m "Initial commit of OfofoLoaded Media website"
     git branch -M main
     git remote add origin https://github.com/[YOUR-USERNAME]/ofofoloaded-media.git
     git push -u origin main
     ```
2. **Deploy on Vercel:**
   - Visit [Vercel](https://vercel.com) and log in with your GitHub account.
   - Click **"Add New"** > **"Project"** on your dashboard.
   - Import the `ofofoloaded-media` repository.
   - Leave the default build settings as they are (Vercel automatically detects Next.js configurations).
   - Click **"Deploy"**.
   - Your site will be live on a production URL in less than 2 minutes! Any changes you push to your GitHub `main` branch will automatically deploy to production.

---

## 📂 Project Structure
```text
ofofoloaded-media/
├── app/                  # App Router Pages
│   ├── about/            # About Page
│   ├── blog/             # Blog list & [slug] dynamic posts
│   ├── contact/          # Contact Form
│   ├── portfolio/        # Success Stories
│   ├── services/         # Service list & [slug] dynamic tiers
│   ├── globals.css       # Custom design system tokens (Tailwind v4)
│   ├── layout.tsx        # Global Layout structure
│   ├── not-found.tsx     # Custom 404
│   ├── robots.ts         # SEO crawlers instructions
│   └── sitemap.ts        # Dynamic XML sitemap
├── components/           # Reusable Components
│   ├── layout/           # Sticky Navbar & Footers
│   └── ui/               # Animation Carousels, Scroll, spotlight cursors
├── lib/                  # Shared Constants & Utilities
│   ├── data.ts           # Services, FAQs, and portfolios datasets
│   └── utils.ts          # WhatsApp URL compiler helper
└── tailwind.config.ts    # Config mapping details
```

---

## 🎨 Creative Agency Credits
- **Designed & Developed by:** [VisioReach Concepts](https://www.visioreach.co)
- **Copyright:** © 2026 OfofoLoaded Media Inc. All Rights Reserved.
