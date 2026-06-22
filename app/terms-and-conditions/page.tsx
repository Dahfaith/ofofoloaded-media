import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Terms & Conditions | OfofoLoaded Media Inc.",
  description: "Read the rules and guidelines governing OfofoLoaded Media services.",
};

export default function TermsAndConditions() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12 text-gray-custom leading-relaxed font-medium">
      <Link
        href="/"
        className="inline-flex items-center text-sm font-semibold text-gray-custom hover:text-white transition-colors mb-8 group"
      >
        <ArrowLeft className="mr-2 w-4 h-4 transition-transform group-hover:-translate-x-1" />
        Back to Home
      </Link>

      <h1 className="text-4xl font-extrabold text-white mb-6 tracking-tight">Terms & Conditions</h1>
      <p className="text-xs uppercase text-primary font-bold tracking-wider mb-8">Last Updated: June 22, 2026</p>

      <div className="space-y-8 text-sm sm:text-base">
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">1. Service Agreement</h2>
          <p>
            By ordering any promotional packages or distribution services from OfofoLoaded Media Inc., you agree to be bound by these Terms & Conditions. You confirm that you hold all necessary copyrights to the music tracks, recordings, artworks, and press assets submitted for promotion.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">2. Promotion Execution & Timelines</h2>
          <p>
            Campaign start dates are estimates and can vary based on release dates and curator alignment. While we guarantee professional pitches and maximum target reach, we do not guarantee specific chart placements or streams, as streaming editor decisions are completely out of our control.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">3. Intellectual Property</h2>
          <p>
            You retain 100% ownership of your musical master assets and compositions. OfofoLoaded Media does not lay claim to any of your intellectual property copyrights by virtue of executing promotional or distribution campaigns.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">4. Refund Policy</h2>
          <p>
            Due to the direct human capital and ad budgets deployed immediately upon launching campaigns, all services are non-refundable once pitches have been submitted to curators or advertising platforms have been configured.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">5. Limitation of Liability</h2>
          <p>
            OfofoLoaded Media Inc. will not be held liable for any damages resulting from temporary streaming platform downtime, account suspensions caused by external/third-party botting services not ordered through us, or changes in streaming platform API policies.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">6. Changes to Terms</h2>
          <p>
            We reserve the right to modify these Terms at any time. Your continued use of our services following any changes signifies your agreement to the updated guidelines.
          </p>
        </section>
      </div>
    </div>
  );
}
