import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Privacy Policy | OfofoLoaded Media Inc.",
  description: "Learn how OfofoLoaded Media handles and protects your personal information.",
};

export default function PrivacyPolicy() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12 text-gray-custom leading-relaxed font-medium">
      <Link
        href="/"
        className="inline-flex items-center text-sm font-semibold text-gray-custom hover:text-white transition-colors mb-8 group"
      >
        <ArrowLeft className="mr-2 w-4 h-4 transition-transform group-hover:-translate-x-1" />
        Back to Home
      </Link>

      <h1 className="text-4xl font-extrabold text-white mb-6 tracking-tight">Privacy Policy</h1>
      <p className="text-xs uppercase text-primary font-bold tracking-wider mb-8">Last Updated: June 22, 2026</p>

      <div className="space-y-8 text-sm sm:text-base">
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">1. Introduction</h2>
          <p>
            Welcome to OfofoLoaded Media Inc. We respect your privacy and are committed to protecting the personal information you share with us. This Privacy Policy details our practices concerning data collection and usage on our website.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">2. Information We Collect</h2>
          <p>
            We do not run direct user registrations or dashboard checkouts. We only collect details that you voluntarily submit through our contact forms or when you start a conversation via WhatsApp. This information includes:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-white/90">
            <li>Your name and email address.</li>
            <li>Your stage name or artist profile links.</li>
            <li>Specific details regarding your track release or promotion expectations.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">3. How We Use Your Information</h2>
          <p>
            Any details you share are strictly used to:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-white/90">
            <li>Consult with you regarding your chosen music promotion packages.</li>
            <li>Execute target playlist pitching and digital marketing campaigns.</li>
            <li>Send newsletters if you opt-in. We do not sell your personal details to third parties.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">4. Cookies & Analytical Data</h2>
          <p>
            We use standard cookies and analytics to evaluate traffic performance, helping us understand how music creators interact with our tools and pages.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">5. Security</h2>
          <p>
            We implement high-grade industrial practices to protect your data from unauthorized access or alteration. However, please note that no electronic transmission over the web is 100% secure.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">6. Contact Us</h2>
          <p>
            For any questions or concerns regarding this Privacy Policy, please send an email to <a href="mailto:info@ofofoloaded.com" className="text-primary hover:underline">info@ofofoloaded.com</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
