import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "../ui/button";
import kitchenImg from "@/assets/Kitchen_Pipe_Replacement.png";
import bathroomImg from "@/assets/Bathroom_Renovation.png";
import commercialImg from "@/assets/Commercial_Leak_Fix.png";


const projects = [
  {
    id: 1,
    title: "Kitchen Pipe Replacement",
    location: "Downtown Dubai",
    image: kitchenImg,
    size: "large", // vertical
  },
  {
    id: 2,
    title: "Bathroom Renovation",
    location: "Abu Dhabi Villa",
    image: bathroomImg,
    size: "small",
  },
  {
    id: 3,
    title: "Commercial Leak Fix",
    location: "Business Bay",
    image: commercialImg,
    size: "small",
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="pt-24 pb-56 bg-[#F5F5F7]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <div className="inline-block px-4 py-1 rounded-full border border-slate-300 text-sm font-medium text-slate-600 mb-6">
              Projects
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight mb-6">
              Our completed plumbing projects to see the quality of our work.
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              From small repairs to large installations, we've successfully tackled
              various challenges, ensuring our customers' satisfaction every step of
              the way.
            </p>
          </div>
          <div>
            <Button variant="outline" className="rounded-full px-8 h-12 border-slate-300 hover:bg-slate-100">
              View all projects
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-auto lg:h-[600px]">
          {/* Large Card (Left) */}
          <div className="lg:col-span-5 h-[400px] lg:h-full relative group overflow-hidden rounded-[32px]">
            <img
              src={projects[0].image}
              alt={projects[0].title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-transparent opacity-80" />
            <div className="absolute bottom-0 left-0 p-8 w-full">
              <div className="flex justify-between items-end">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-1">{projects[0].title}</h3>
                  <p className="text-gray-300">{projects[0].location}</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white">
                  <ArrowUpRight size={20} />
                </div>
              </div>
            </div>
          </div>

          {/* Small Cards (Right) */}
          <div className="lg:col-span-7 flex flex-col gap-6 h-full">
            {projects.slice(1).map((project) => (
              <div key={project.id} className="relative flex-1 group overflow-hidden rounded-[32px] min-h-[250px]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-0 left-0 p-8 w-full">
                  <div className="flex justify-between items-end">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-1">{project.title}</h3>
                      <p className="text-gray-300 text-sm">{project.location}</p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-blue-600 transition-colors">
                      <ArrowUpRight size={16} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
