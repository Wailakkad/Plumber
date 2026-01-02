import React from "react";

const bgImage = "https://images.unsplash.com/photo-1560673429-b9b9338a360a?auto=format&fit=crop&q=80&w=1920";

export const Stats = () => {
  return (
    <section className="py-12 bg-[#F5F5F7]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="relative rounded-[32px] overflow-hidden min-h-[300px] flex items-center justify-center">
          {/* Background */}
          <div className="absolute inset-0">
            <img src={bgImage} alt="Water Background" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-slate-900/80" />
          </div>

          {/* Content */}
          <div className="relative z-10 w-full px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/20">
              
              <div className="flex flex-col items-center justify-center p-4">
                <div className="text-5xl md:text-6xl font-bold text-white mb-2">14+</div>
                <div className="text-gray-300 text-sm md:text-base uppercase tracking-wider">Years of Experience</div>
              </div>

              <div className="flex flex-col items-center justify-center p-4">
                <div className="text-5xl md:text-6xl font-bold text-white mb-2">95%</div>
                <div className="text-gray-300 text-sm md:text-base uppercase tracking-wider">Customer Satisfaction</div>
              </div>

              <div className="flex flex-col items-center justify-center p-4">
                <div className="text-5xl md:text-6xl font-bold text-white mb-2">5+</div>
                <div className="text-gray-300 text-sm md:text-base uppercase tracking-wider">Industry Awards</div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
