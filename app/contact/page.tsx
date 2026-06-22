"use client";

import { useForm } from "react-hook-form";
import { services } from "@/lib/data";
import { getWhatsAppLink } from "@/lib/utils";
import { Mail, MessageCircle, MapPin, Send, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

interface ContactFormData {
  name: string;
  email: string;
  service: string;
  message: string;
}

export default function Contact() {
  const { register, handleSubmit, formState: { errors } } = useForm<ContactFormData>();

  const onSubmit = (data: ContactFormData) => {
    const formattedMessage = `Hello OfofoLoaded Media,

My name is ${data.name}.
Email: ${data.email}.
I'm interested in the service: ${data.service}.

Message:
${data.message}`;

    const link = getWhatsAppLink(formattedMessage);
    window.open(link, "_blank");
  };

  return (
    <div className="relative overflow-hidden w-full pb-20">
      {/* Background spotlights */}
      <div className="absolute top-[-5%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-[150px] pointer-events-none" />

      {/* Header */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center space-x-2 bg-card border border-card-border px-4 py-2 rounded-full mb-6"
          >
            <Sparkles className="w-4 h-4 text-primary animate-pulse" />
            <span className="text-xs font-semibold tracking-wider uppercase text-white/90">
              Direct Contact
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6"
          >
            Let's Talk <span className="text-gradient-orange">About Your Release</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg md:text-xl text-gray-custom leading-relaxed font-medium"
          >
            Fill out the form below to compile your project requirements and start a direct chat with our promotion manager on WhatsApp.
          </motion.p>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Contact Details & Map */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-card border border-card-border rounded-3xl p-8 space-y-6">
              <h3 className="text-2xl font-bold text-white">Contact Info</h3>
              
              <div className="space-y-4">
                <a
                  href="https://wa.me/2348137156830"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#25D366]/10 flex items-center justify-center text-[#25D366]">
                    <MessageCircle className="w-5 h-5 fill-[#25D366] text-[#25D366]" />
                  </div>
                  <div>
                    <span className="text-xs text-gray-custom font-semibold uppercase tracking-wider block">WhatsApp Direct</span>
                    <span className="text-white font-medium group-hover:text-primary transition-colors">+234 813 715 6830</span>
                  </div>
                </a>

                <a
                  href="mailto:info@ofofoloaded.com"
                  className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-gray-custom font-semibold uppercase tracking-wider block">Email Address</span>
                    <span className="text-white font-medium group-hover:text-primary transition-colors">info@ofofoloaded.com</span>
                  </div>
                </a>

                <div className="flex items-start gap-4 p-4 rounded-xl">
                  <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-gray-custom font-semibold uppercase tracking-wider block">Headquarters</span>
                    <span className="text-white font-medium">Lagos, Nigeria</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map placeholder */}
            <div className="bg-card border border-card-border rounded-3xl overflow-hidden h-[250px] relative shadow-xl">
              <iframe
                title="OfofoLoaded Office Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126846.02385154378!2d3.3361830499999997!3d6.5243793!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8b2ae68280c1%3A0xdc9e8a667403716f!2sLagos!5e0!3m2!1sen!2sng!4v1624892400000!5m2!1sen!2sng"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(100%) invert(90%) contrast(90%)" }}
                allowFullScreen={false}
                loading="lazy"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="bg-card border border-card-border rounded-3xl p-8 sm:p-10 space-y-6 shadow-2xl"
            >
              <h3 className="text-2xl font-bold text-white mb-2">Send a Message</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs text-gray-custom font-semibold uppercase tracking-wider block">Your Name</label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Enter your name"
                    {...register("name", { required: "Name is required" })}
                    className="w-full bg-background border border-card-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary text-sm"
                  />
                  {errors.name && <span className="text-red-500 text-xs block">{errors.name.message}</span>}
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs text-gray-custom font-semibold uppercase tracking-wider block">Your Email</label>
                  <input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    {...register("email", { 
                      required: "Email is required",
                      pattern: { value: /^\S+@\S+$/i, message: "Invalid email address" }
                    })}
                    className="w-full bg-background border border-card-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary text-sm"
                  />
                  {errors.email && <span className="text-red-500 text-xs block">{errors.email.message}</span>}
                </div>
              </div>

              {/* Service Select */}
              <div className="space-y-2">
                <label htmlFor="service" className="text-xs text-gray-custom font-semibold uppercase tracking-wider block">Select Service</label>
                <select
                  id="service"
                  {...register("service", { required: "Please select a service" })}
                  className="w-full bg-background border border-card-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary text-sm appearance-none"
                >
                  <option value="" className="bg-card">Choose a promo option...</option>
                  {services.map((service) => (
                    <option key={service.id} value={service.title} className="bg-card">
                      {service.title}
                    </option>
                  ))}
                </select>
                {errors.service && <span className="text-red-500 text-xs block">{errors.service.message}</span>}
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label htmlFor="message" className="text-xs text-gray-custom font-semibold uppercase tracking-wider block">Campaign Description</label>
                <textarea
                  id="message"
                  rows={5}
                  placeholder="Tell us about your song, budget, release date, and expectations..."
                  {...register("message", { required: "Please enter your details" })}
                  className="w-full bg-background border border-card-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary text-sm"
                />
                {errors.message && <span className="text-red-500 text-xs block">{errors.message.message}</span>}
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center px-6 py-4 rounded-full text-base font-bold bg-gradient-orange text-white hover:bg-gradient-orange-hover transition-colors shadow-lg shadow-primary/20 hover:scale-[1.01] duration-300"
              >
                <Send className="mr-2 w-5 h-5" />
                Submit and Open WhatsApp
              </button>
            </form>
          </div>

        </div>
      </section>
    </div>
  );
}
