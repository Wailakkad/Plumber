import React from "react";
import "../styles/fonts.css";
import { Header } from "./components/landing/Header";
import { Hero } from "./components/landing/Hero";
import { About } from "./components/landing/About";
import { Stats } from "./components/landing/Stats";
import { Projects } from "./components/landing/Projects";
import { Services } from "./components/landing/Services";
import { Testimonials } from "./components/landing/Testimonials";
import { Blog } from "./components/landing/Blog";
import { Footer } from "./components/landing/Footer";
import { ChatBot } from "./components/landing/ChatBot";

export default function App() {
  return (
    <div className="min-h-screen font-sans bg-[#F5F5F7] text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      <Header />
      <main>
        <Hero />
        <About />
        <Stats />
        <Projects />
        <Services />
        <Testimonials />
        <Blog />
      </main>
      <Footer />
      <ChatBot />
    </div>
  );
}
