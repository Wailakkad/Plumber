import React from "react";
import verticalImg from "@/assets/vertical.png";
import helpImg from "@/assets/help.png";
import toolsImg from "@/assets/tools.png";

const images = {
  portrait: verticalImg,
  tools: toolsImg,
  sink: helpImg
};

export const About = () => {
  return (
    <section id="about" className="py-24 bg-[#F5F5F7] relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Content */}
          <div className="order-2 lg:order-1">
            <div className="inline-block px-4 py-1 rounded-full border border-slate-300 text-sm font-medium text-slate-600 mb-6">

            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight mb-6">
              Passion, dedication and a commitment to excellence in plumbing services.
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              Founded with a vision to redefine the standards of quality in the
              industry, we've embarked on a journey to provide unparalleled pipe
              repair and installation solutions. Our team of certified professionals
              brings years of experience to every job, ensuring that your plumbing
              issues are resolved quickly and effectively.
            </p>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-blue-600" />
                <span className="text-slate-700 font-medium">Licensed & Insured Professionals</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-blue-600" />
                <span className="text-slate-700 font-medium">Upfront Pricing, No Hidden Fees</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-blue-600" />
                <span className="text-slate-700 font-medium">Satisfaction Guaranteed</span>
              </div>
            </div>
          </div>

          {/* Image Collage */}
          <div className="order-1 lg:order-2 relative h-[600px] w-full hidden md:block">
            {/* Main Vertical Image */}
            <div className="absolute left-0 top-0 w-[47%] h-[90%] rounded-[32px] overflow-hidden shadow-xl z-10">
              <img src={images.portrait} alt="Plumber Portrait" className="w-full h-full object-cover" />
            </div>

            {/* Grid Images */}
            <div className="absolute right-0 top-12 w-[50%] h-[54%] rounded-[32px] overflow-hidden shadow-lg z-0">
              <img src={images.sink} alt="Sink Repair" className="w-full h-full object-cover" />
            </div>

            <div className="absolute right-[10%] bottom-0 w-[40%] h-[35%] rounded-[32px] overflow-hidden shadow-lg z-20">
              <img src={images.tools} alt="Tools" className="w-full h-full object-cover" />
            </div>

            {/* Decorative element */}
            <div className="absolute right-4 top-[50%] w-24 h-24 bg-blue-600/10 rounded-full blur-xl" />
          </div>
        </div>
      </div>
    </section>
  );
};
