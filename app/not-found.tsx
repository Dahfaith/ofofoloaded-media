import Link from "next/link";
import { HelpCircle, ArrowLeft } from "lucide-react";

export const metadata = {
  title: "404 - Page Not Found | OfofoLoaded Media Inc.",
  description: "The page you are looking for does not exist.",
};

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-6">
      <div className="absolute top-[-5%] right-[-10%] w-[35%] h-[35%] rounded-full bg-primary/10 blur-[150px] pointer-events-none" />
      
      <div className="w-20 h-20 bg-primary/10 border border-primary/20 rounded-full flex items-center justify-center text-primary mb-8 animate-bounce">
        <HelpCircle className="w-10 h-10" />
      </div>

      <h1 className="text-6xl sm:text-8xl font-black text-white tracking-tight mb-4">
        404
      </h1>
      <h2 className="text-2xl sm:text-3xl font-extrabold text-gradient-orange mb-6">
        Oops! Page Not Found
      </h2>
      <p className="text-gray-custom max-w-md mx-auto mb-10 leading-relaxed font-medium">
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable. Let's get you back on track.
      </p>

      <Link
        href="/"
        className="inline-flex items-center justify-center px-8 py-4 rounded-full text-base font-bold bg-gradient-orange text-white hover:bg-gradient-orange-hover transition-colors shadow-lg shadow-primary/20 hover:scale-105 duration-300"
      >
        <ArrowLeft className="mr-2 w-5 h-5" />
        Go Back Home
      </Link>
    </div>
  );
}
