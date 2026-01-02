import React from "react";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "../ui/button";
import heroImg from "@/assets/hero.png";

export const Hero = () => {
  return (

    <section className="relative w-full min-h-[100vh] flex items-center bg-slate-900 overflow-hidden">
      {/* Background Image - Positioned Right */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImg}
          alt="Professional Plumber"
          className="w-full h-full object-cover object-right opacity-80 md:opacity-100"
        />

        {/* Gradient Overlay for Text Readability on Mobile/Tablet */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/60 to-transparent md:via-slate-900/40" />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 w-full py-24 md:py-32">
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12 md:col-span-7 lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-slate-900/80 backdrop-blur-sm p-8 md:p-12 rounded-[32px] border border-white/10 text-white"
            >
              <div className="text-blue-400 font-medium tracking-wide text-sm mb-4 uppercase">
                Plumbing Services
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Quality Repairs & Plumbing Solutions Guaranteed
              </h1>
              <p className="text-gray-300 text-lg mb-8 leading-relaxed max-w-lg">
                Fixing a leaky pipe or installing new plumbing fixtures, our team
                of skilled plumbers is here to ensure your home's plumbing works
                seamlessly.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-8 h-14 text-base font-semibold">
                  Get a solution <ArrowUpRight className="ml-2 w-5 h-5" />
                </Button>
                <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 rounded-full px-8 h-14 text-base font-semibold bg-transparent">
                  Learn more
                </Button>
              </div>
            </motion.div>

            {/* Floating Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-12 mb-16 inline-flex items-center gap-4 bg-slate-800/90 backdrop-blur-md p-4 pr-8 rounded-full border border-white/10"
            >
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center shrink-0">
                <ShieldCheck className="text-white w-6 h-6" />
              </div>
              <div>
                <div className="text-white font-bold text-sm">24/7 Emergency Support</div>
                <div className="text-gray-400 text-xs">Certified local plumbers</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>

  );
};
