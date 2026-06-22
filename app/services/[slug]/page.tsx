import { services } from "@/lib/data";
import { notFound } from "next/navigation";
import { Check, MessageSquare, ArrowLeft, Star, ShieldCheck, HelpCircle } from "lucide-react";
import Link from "next/link";
import { getWhatsAppLink } from "@/lib/utils";
import FAQAccordion from "@/components/ui/FAQAccordion";
import TestimonialSlider from "@/components/ui/TestimonialSlider";
import { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

// Generate metadata dynamically for SEO
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  return {
    title: `${service.title} | OfofoLoaded Media Inc.`,
    description: service.shortDescription,
    openGraph: {
      title: `${service.title} | OfofoLoaded Media Inc.`,
      description: service.shortDescription,
      url: `https://ofofoloaded.com/services/${service.slug}`,
    },
  };
}

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const Icon = service.icon;

  const basicWhatsApp = getWhatsAppLink(
    `Hello OfofoLoaded Media, I'm interested in your ${service.title} (Basic Package) at ${service.pricing.basic.price}. I'd like to proceed.`
  );

  const premiumWhatsApp = getWhatsAppLink(
    `Hello OfofoLoaded Media, I'm interested in your ${service.title} (Premium Package) at ${service.pricing.premium.price}. I'd like to proceed.`
  );

  const generalWhatsApp = getWhatsAppLink(
    `Hello OfofoLoaded Media, I have a few questions about your ${service.title} package. Please help.`
  );

  return (
    <div className="relative overflow-hidden w-full pb-20">
      {/* Glow background */}
      <div className="absolute top-[-5%] right-[-10%] w-[35%] h-[35%] rounded-full bg-primary/10 blur-[120px] pointer-events-none" />

      {/* Breadcrumb / Back Button */}
      <div className="max-w-7xl mx-auto px-6 pt-6">
        <Link
          href="/services"
          className="inline-flex items-center text-sm font-semibold text-gray-custom hover:text-white transition-colors group"
        >
          <ArrowLeft className="mr-2 w-4 h-4 transition-transform group-hover:-translate-x-1" />
          Back to all services
        </Link>
      </div>

      {/* Hero Banner Section */}
      <section className="pt-12 pb-16 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 space-y-6">
            <span className="bg-primary/20 text-primary text-xs uppercase font-bold tracking-widest px-3 py-1.5 rounded-full border border-primary/30 inline-block">
              {service.category.toUpperCase()} PROMOTION
            </span>
            <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight">
              {service.title}
            </h1>
            <p className="text-lg md:text-xl text-gray-custom leading-relaxed">
              {service.longDescription}
            </p>
          </div>
          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-3xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shadow-2xl">
              <Icon className="w-12 h-12 sm:w-16 sm:h-16 animate-pulse-slow" />
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Analysis & Benefits Grid */}
      <section className="py-16 bg-card/25 border-y border-card-border px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Key Benefits */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-primary" />
              Campaign Benefits
            </h3>
            <ul className="space-y-4">
              {service.benefits.map((benefit, i) => (
                <li key={i} className="flex items-start text-gray-custom">
                  <span className="w-5 h-5 rounded-full bg-primary/25 flex items-center justify-center text-primary mr-3.5 mt-0.5 shrink-0">
                    <Check className="w-3 h-3" />
                  </span>
                  <span className="text-sm sm:text-base leading-relaxed text-white/90">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* What's Included */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white flex items-center gap-2">
              <Check className="w-6 h-6 text-primary" />
              What's Included in the Box
            </h3>
            <ul className="space-y-4">
              {service.whatsIncluded.map((item, i) => (
                <li key={i} className="flex items-center text-gray-custom text-sm sm:text-base">
                  <span className="w-2 h-2 rounded-full bg-secondary mr-3 shrink-0" />
                  <span className="text-white/90">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Pricing Matrix */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-xs uppercase tracking-widest text-primary font-bold mb-3">Transparent Rates</h2>
          <h3 className="text-3xl sm:text-5xl font-extrabold text-white">Choose Your Promo Tier</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Basic tier */}
          <div className="bg-card border border-card-border hover:border-card-border/90 rounded-3xl p-8 flex flex-col justify-between shadow-xl transition-all duration-300">
            <div className="space-y-6">
              <div>
                <span className="text-xs text-gray-custom uppercase font-bold tracking-wider">Starter Level</span>
                <h4 className="text-2xl font-bold text-white mt-1">Basic Package</h4>
              </div>
              <p className="text-4xl sm:text-5xl font-extrabold text-white">
                {service.pricing.basic.price}
              </p>
              <ul className="space-y-3.5 border-t border-card-border pt-6">
                {service.pricing.basic.features.map((feat, idx) => (
                  <li key={idx} className="flex items-center text-sm text-gray-custom">
                    <Check className="w-4.5 h-4.5 text-primary mr-3 shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
            <a
              href={basicWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center px-6 py-3.5 rounded-full text-sm font-bold bg-card border border-card-border hover:border-primary text-white hover:text-white transition-colors mt-8"
            >
              Order Basic Package
            </a>
          </div>

          {/* Premium tier */}
          <div className="bg-card border-2 border-primary rounded-3xl p-8 flex flex-col justify-between shadow-2xl relative">
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-extrabold tracking-widest px-3 py-1 rounded-full uppercase shadow-md">
              Most Popular
            </span>
            <div className="space-y-6">
              <div>
                <span className="text-xs text-secondary uppercase font-bold tracking-wider">Scale Campaign</span>
                <h4 className="text-2xl font-bold text-white mt-1">Premium Package</h4>
              </div>
              <p className="text-4xl sm:text-5xl font-extrabold text-gradient-orange">
                {service.pricing.premium.price}
              </p>
              <ul className="space-y-3.5 border-t border-card-border pt-6">
                {service.pricing.premium.features.map((feat, idx) => (
                  <li key={idx} className="flex items-center text-sm text-white/95">
                    <Check className="w-4.5 h-4.5 text-secondary mr-3 shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
            <a
              href={premiumWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center px-6 py-3.5 rounded-full text-sm font-bold bg-gradient-orange text-white hover:bg-gradient-orange-hover transition-colors mt-8 shadow-lg shadow-primary/20"
            >
              Order Premium Package
            </a>
          </div>
        </div>
      </section>

      {/* Service FAQs */}
      {service.faqs && service.faqs.length > 0 && (
        <section className="py-20 px-6 bg-card/25 border-t border-card-border">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-xs uppercase tracking-widest text-primary font-bold mb-3 flex items-center justify-center gap-1.5">
                <HelpCircle className="w-4 h-4 text-primary" /> FAQ
              </h2>
              <h3 className="text-3xl font-extrabold text-white">Specific Service Questions</h3>
            </div>
            <FAQAccordion items={service.faqs} />
          </div>
        </section>
      )}

      {/* Testimonials */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-xs uppercase tracking-widest text-primary font-bold mb-3">Client Feedback</h2>
            <h3 className="text-3xl font-extrabold text-white">What Artists Say About This Service</h3>
          </div>
          <TestimonialSlider />
        </div>
      </section>

      {/* Footer Banner */}
      <section className="py-20 text-center max-w-4xl mx-auto px-6 mt-12 bg-card border border-card-border rounded-3xl shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,122,0,0.05)_0%,transparent_60%)] pointer-events-none" />
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-6">
          Still Have Questions?
        </h2>
        <p className="text-gray-custom max-w-xl mx-auto mb-10 text-sm sm:text-base">
          Our booking coordinators are available right now on WhatsApp to clarify variables and help construct a target strategy.
        </p>
        <a
          href={generalWhatsApp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center px-10 py-5 rounded-full text-lg font-bold bg-card border border-card-border hover:border-primary text-white hover:text-white transition-colors"
        >
          <MessageSquare className="mr-3 w-6 h-6 text-primary" />
          Chat With Promotion Manager
        </a>
      </section>
    </div>
  );
}
