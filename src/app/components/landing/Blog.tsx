import { ArrowRight } from "lucide-react";
import signsImg from "@/assets/5_Signs.png";
import howToImg from "@/assets/How_to.png";
import whyImg from "@/assets/Why.png";

const posts = [
  {
    id: 1,
    title: "5 Signs You Have a Hidden Water Leak",
    category: "Maintenance",
    excerpt: "Learn how to spot the early warning signs of water leaks to prevent costly water damage in your home.",
    image: signsImg,
  },
  {
    id: 2,
    title: "How to Unclog a Drain Without Chemicals",
    category: "Tips & Tricks",
    excerpt: "Discover eco-friendly and effective ways to clear stubborn drain blockages using common household items.",
    image: howToImg,
  },
  {
    id: 3,
    title: "Why Routine Plumbing Maintenance Matters",
    category: "Insights",
    excerpt: "Regular inspections can extend the lifespan of your plumbing system and save you money in the long run.",
    image: whyImg,
  },
];

export const Blog = () => {
  return (
    <section id="blog" className="py-24 bg-[#F5F5F7]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="mb-16">
          <div className="inline-block px-4 py-1 rounded-full border border-slate-300 text-sm font-medium text-slate-600 mb-6">
            Articles
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight mb-6">
            Explore our plumbing tips, guides, and industry insights.
          </h2>
          <p className="text-lg text-slate-600">
            Expert advice to help you maintain your home's plumbing system.
          </p>
        </div>

        <div className="flex flex-col gap-8 max-w-5xl">
          {posts.map((post) => (
            <div
              key={post.id}
              className="group flex flex-col md:flex-row gap-6 md:gap-12 items-center bg-white p-6 rounded-[32px] hover:shadow-md transition-shadow"
            >
              <div className="w-full md:w-[280px] h-[180px] rounded-2xl overflow-hidden shrink-0">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex-1">
                <div className="text-blue-600 font-medium text-sm mb-3">
                  {post.category}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-blue-700 transition-colors">
                  {post.title}
                </h3>
                <p className="text-slate-500 mb-6 leading-relaxed">
                  {post.excerpt}
                </p>
                <a
                  href="#"
                  className="inline-flex items-center text-slate-900 font-semibold hover:text-blue-600 transition-colors"
                >
                  Read more <ArrowRight size={16} className="ml-2" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
