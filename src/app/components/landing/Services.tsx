import React, { useState } from "react";
import { Wrench, Search, Snowflake, Flame, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../../../lib/utils";
import pipeRepairImg from "@/assets/pipe_repair.png";
import inspectionsImg from "@/assets/Pipe_Inspections.png";
import frozenImg from "@/assets/Repairs_for_Frozen_Pipes.png";
import sweatingImg from "@/assets/Sweating_Pipe_Repairs.png";


const services = [
  {
    id: "repairs",
    title: "Pipe Repairs",
    description: "Fixing leaks, bursts, and corrosion in all pipe types.",
    icon: Wrench,
    image: pipeRepairImg,
    details: "We specialize in fast, reliable pipe repair for residential and commercial properties. Our team uses advanced diagnostics to locate and fix issues with minimal disruption."
  },
  {
    id: "inspections",
    title: "Pipe Inspections",
    description: "Camera inspections to detect blockages and damage.",
    icon: Search,
    image: inspectionsImg,
    details: "State-of-the-art camera technology allows us to see inside your pipes without digging, identifying potential problems before they become disasters."
  },
  {
    id: "frozen",
    title: "Repairs for frozen pipes",
    description: "Safe thawing and repair of weather-damaged pipes.",
    icon: Snowflake,
    image: frozenImg,
    details: "Winter can be tough on plumbing. We provide emergency thawing and repair services to get your water flowing again quickly."
  },
  {
    id: "sweating",
    title: "Sweating pipe repairs",
    description: "Fixing condensation issues and pipe joint soldering.",
    icon: Flame,
    image: sweatingImg,
    details: "Whether it's condensation control or copper pipe soldering, our experts handle sweating pipes with precision."
  },
];

export const Services = () => {
  const [activeService, setActiveService] = useState<string | null>("repairs");

  return (
    <section id="services" className="py-24 bg-[#F5F5F7]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="mb-16">
          <div className="inline-block px-4 py-1 rounded-full border border-slate-300 text-sm font-medium text-slate-600 mb-6">
            Services
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight mb-6">
            Services we offer to solve your plumbing problems.
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl">
            Our comprehensive range of plumbing services covers everything from
            routine maintenance to emergency repairs, delivered by certified experts.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {services.map((service) => (
            <div
              key={service.id}
              className={cn(
                "group rounded-[32px] transition-all duration-300 overflow-hidden",
                activeService === service.id
                  ? "bg-white shadow-lg"
                  : "bg-transparent hover:bg-white/50"
              )}
            >
              <button
                onClick={() => setActiveService(activeService === service.id ? null : service.id)}
                className="w-full flex items-center justify-between p-6 md:p-8 text-left focus:outline-none"
              >
                <div className="flex items-center gap-6">
                  <div className={cn(
                    "w-12 h-12 rounded-full flex items-center justify-center border transition-colors",
                    activeService === service.id ? "bg-blue-600 border-blue-600 text-white" : "border-slate-300 text-slate-600"
                  )}>
                    <service.icon size={20} />
                  </div>
                  <span className="text-xl md:text-2xl font-bold text-slate-900">
                    {service.title}
                  </span>
                </div>
                <div className="hidden md:block text-slate-500 font-medium">
                  {service.description}
                </div>
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300",
                  activeService === service.id ? "rotate-90 bg-slate-100" : "bg-transparent"
                )}>
                  <ArrowRight size={16} className="text-slate-900" />
                </div>
              </button>

              <AnimatePresence>
                {activeService === service.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 md:p-8 pt-0">
                      <div className="relative h-[300px] md:h-[400px] w-full rounded-[24px] overflow-hidden">
                        <img
                          src={service.image}
                          alt={service.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent" />
                        <div className="absolute bottom-0 left-0 p-8 md:p-12 max-w-3xl">
                          <p className="text-lg md:text-xl text-white font-medium leading-relaxed">
                            {service.details}
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
