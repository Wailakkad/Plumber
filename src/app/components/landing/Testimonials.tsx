import React from "react";
import { Star } from "lucide-react";
import { motion } from "motion/react";
import sarahImg from "@/assets/sarah.png";
import mohammedImg from "@/assets/mohammed.png";
import davidImg from "@/assets/david.png";

const testimonials = [
  {
    id: 1,
    quote: "The team arrived on time, fixed the leak quickly, and left the bathroom spotless. Highly recommended!",
    name: "Sarah Jenkins",
    role: "Homeowner, Abu Dhabi",
    rating: 5,
    image: sarahImg,
  },
  {
    id: 2,
    quote: "Professional, courteous, and very knowledgeable. They explained the issue clearly and the price was fair.",
    name: "Mohammed Al-Fayed",
    role: "Business Owner, Dubai",
    rating: 5,
    image: mohammedImg,
  },
  {
    id: 3,
    quote: "We've used Plumber Services for all our properties. They are reliable and their work is always top notch.",
    name: "David Chen",
    role: "Property Manager",
    rating: 5,
    image: davidImg,
  },
];

// Duplicate for infinite scroll
const infiniteTestimonials = [...testimonials, ...testimonials, ...testimonials];

export const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 bg-[#F5F5F7] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 mb-16">
        <div className="inline-block px-4 py-1 rounded-full border border-slate-300 text-sm font-medium text-slate-600 mb-6">
          Testimonials
        </div>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight mb-6">
          What our customers say about our plumbing work.
        </h2>
        <p className="text-lg text-slate-600">
          Real feedback from satisfied clients across the UAE.
        </p>
      </div>

      <div className="relative">
        {/* Gradients to fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#F5F5F7] to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#F5F5F7] to-transparent z-10" />

        <motion.div
          className="flex gap-8 px-4"
          animate={{
            x: [0, -1200], // Adjust based on content width
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{ width: "max-content" }}
        >
          {infiniteTestimonials.map((testimonial, idx) => (
            <div
              key={`${testimonial.id}-${idx}`}
              className="bg-white p-8 rounded-[32px] shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between min-h-[300px] w-[400px]"
            >
              <div>
                <div className="flex gap-1 mb-6 text-yellow-400">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={20} fill="currentColor" />
                  ))}
                </div>
                <p className="text-xl text-slate-800 font-medium leading-relaxed mb-8">
                  "{testimonial.quote}"
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-slate-100 shadow-sm">
                  <img src={testimonial.image} alt={testimonial.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">{testimonial.name}</div>
                  <div className="text-slate-500 text-sm">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
