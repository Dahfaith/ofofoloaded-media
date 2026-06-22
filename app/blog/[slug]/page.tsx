import { blogPosts } from "@/lib/data";
import { notFound } from "next/navigation";
import { Calendar, Clock, ArrowLeft, MessageSquare, Sparkles } from "lucide-react";
import Link from "next/link";
import { getWhatsAppLink } from "@/lib/utils";
import Image from "next/image";
import { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: "Article Not Found",
    };
  }

  return {
    title: `${post.title} | OfofoLoaded Media Inc. Blog`,
    description: post.summary,
    openGraph: {
      title: `${post.title} | OfofoLoaded Media Inc. Blog`,
      description: post.summary,
      url: `https://ofofoloaded.com/blog/${post.slug}`,
    },
  };
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const consultWhatsApp = getWhatsAppLink(
    `Hello OfofoLoaded Media, I read your blog post "${post.title}" and I would like to consult with you on my music career.`
  );

  return (
    <div className="relative overflow-hidden w-full pb-20">
      {/* Background spotlights */}
      <div className="absolute top-[-5%] left-[-10%] w-[35%] h-[35%] rounded-full bg-primary/10 blur-[120px] pointer-events-none" />

      {/* Back button */}
      <div className="max-w-4xl mx-auto px-6 pt-6">
        <Link
          href="/blog"
          className="inline-flex items-center text-sm font-semibold text-gray-custom hover:text-white transition-colors group"
        >
          <ArrowLeft className="mr-2 w-4 h-4 transition-transform group-hover:-translate-x-1" />
          Back to all articles
        </Link>
      </div>

      {/* Article Header */}
      <article className="max-w-4xl mx-auto px-6 pt-12">
        <header className="space-y-6">
          <span className="bg-primary/20 text-primary text-xs uppercase font-bold tracking-widest px-3 py-1.5 rounded-full border border-primary/30 inline-block">
            {post.category}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            {post.title}
          </h1>

          <div className="flex items-center text-xs sm:text-sm text-gray-custom space-x-6 border-y border-card-border/60 py-4">
            <span className="flex items-center">
              <Calendar className="w-4 h-4 mr-2 text-primary" />
              {post.date}
            </span>
            <span className="flex items-center">
              <Clock className="w-4 h-4 mr-2 text-primary" />
              {post.readTime}
            </span>
            <span className="text-white/80 font-semibold">
              By OfofoLoaded Editorial
            </span>
          </div>
        </header>

        {/* Hero Image */}
        <div className="relative h-[250px] sm:h-[450px] w-full rounded-3xl overflow-hidden border border-card-border mt-8 shadow-2xl">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover"
            unoptimized
          />
        </div>

        {/* Article Body */}
        <div className="mt-12 text-gray-custom text-base sm:text-lg leading-relaxed space-y-6 font-medium max-w-3xl">
          <p className="text-white font-semibold text-lg sm:text-xl border-l-4 border-primary pl-4 py-1">
            {post.summary}
          </p>
          <p>
            {post.content}
          </p>
          <p>
            Success in the modern music ecosystem requires a balanced approach. It is not enough to simply upload your tracks and hope for the best. By incorporating active pitching timelines, building highly targeted Meta funnels, and leveraging blog publications, independent artists can build sustainable momentum.
          </p>
          <p>
            At OfofoLoaded Media, we collaborate with artists from start to finish, managing key administrative distributions while executing massive, anti-bot playlist campaigns.
          </p>
        </div>

        {/* Horizontal break */}
        <hr className="border-card-border my-16" />

        {/* Consult Banner */}
        <section className="bg-card border border-card-border rounded-3xl p-8 sm:p-12 text-center shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-2xl" />
          <div className="max-w-2xl mx-auto space-y-6 relative z-10">
            <Sparkles className="w-8 h-8 text-primary mx-auto animate-pulse" />
            <h3 className="text-2xl sm:text-4xl font-extrabold text-white">
              Ready to Accelerate Your Promotion?
            </h3>
            <p className="text-gray-custom leading-relaxed">
              We translate insights into real streaming charts. Contact our promo managers directly to configure a custom playlist pitch or distribution plan.
            </p>
            <a
              href={consultWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 rounded-full text-base font-bold bg-gradient-orange text-white hover:bg-gradient-orange-hover transition-colors shadow-lg shadow-primary/20"
            >
              <MessageSquare className="mr-2.5 w-5 h-5" />
              Discuss With A Strategist
            </a>
          </div>
        </section>
      </article>
    </div>
  );
}
