import React from "react";
import { ArrowRight, Facebook, Twitter, Instagram, Linkedin, Phone, Mail, MapPin } from "lucide-react";
import { Button } from "../ui/button";

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white pt-24 pb-8 rounded-t-[48px] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        
        {/* Top CTA Strip */}
        <div className="bg-blue-600 rounded-[32px] p-8 md:p-16 flex flex-col lg:flex-row items-center justify-between gap-8 relative overflow-hidden mb-24">
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-0 leading-tight">
              Schedule your plumbing service today!
            </h2>
          </div>
          <div className="relative z-10 w-full lg:w-auto">
            <div className="bg-white/10 backdrop-blur-sm p-2 rounded-full flex w-full lg:w-[450px]">
                <input 
                    type="email" 
                    placeholder="Enter email address" 
                    className="bg-transparent border-none text-white placeholder:text-blue-100 flex-1 px-6 outline-none"
                />
                <Button className="bg-white text-blue-600 hover:bg-blue-50 rounded-full px-8 h-12">
                    Submit <ArrowRight size={18} className="ml-2" />
                </Button>
            </div>
          </div>
          
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full blur-3xl opacity-50 translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-700 rounded-full blur-3xl opacity-50 -translate-x-1/2 translate-y-1/2" />
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            
            {/* Branding */}
            <div className="lg:col-span-1">
                <div className="text-2xl font-bold tracking-tight mb-6">PLUMBER SERVICES</div>
                <p className="text-gray-400 leading-relaxed mb-8">
                    Your trusted partner for all plumbing needs in Abu Dhabi and beyond. Quality, reliability, and excellence in every drop.
                </p>
                <div className="flex gap-4">
                    <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                        <Facebook size={18} />
                    </a>
                    <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                        <Twitter size={18} />
                    </a>
                    <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                        <Instagram size={18} />
                    </a>
                    <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                        <Linkedin size={18} />
                    </a>
                </div>
            </div>

            {/* Menu */}
            <div>
                <h3 className="font-bold text-lg mb-6">Menu</h3>
                <ul className="space-y-4 text-gray-400">
                    <li><a href="#" className="hover:text-blue-400 transition-colors">Home</a></li>
                    <li><a href="#about" className="hover:text-blue-400 transition-colors">About</a></li>
                    <li><a href="#services" className="hover:text-blue-400 transition-colors">Services</a></li>
                    <li><a href="#projects" className="hover:text-blue-400 transition-colors">Projects</a></li>
                    <li><a href="#blog" className="hover:text-blue-400 transition-colors">Blog</a></li>
                </ul>
            </div>

            {/* Services */}
            <div>
                <h3 className="font-bold text-lg mb-6">Services</h3>
                <ul className="space-y-4 text-gray-400">
                    <li><a href="#" className="hover:text-blue-400 transition-colors">Pipe Repairs</a></li>
                    <li><a href="#" className="hover:text-blue-400 transition-colors">Pipe Installations</a></li>
                    <li><a href="#" className="hover:text-blue-400 transition-colors">Pipe Inspections</a></li>
                    <li><a href="#" className="hover:text-blue-400 transition-colors">Drain Cleaning</a></li>
                    <li><a href="#" className="hover:text-blue-400 transition-colors">Leak Detection</a></li>
                </ul>
            </div>

             {/* Contact */}
             <div>
                <h3 className="font-bold text-lg mb-6">Let's talk</h3>
                <ul className="space-y-6 text-gray-400">
                    <li className="flex items-start gap-4">
                        <MapPin size={20} className="text-blue-500 shrink-0 mt-1" />
                        <span>503 Park Avenue, Abu Dhabi, UAE</span>
                    </li>
                    <li className="flex items-center gap-4">
                        <Mail size={20} className="text-blue-500 shrink-0" />
                        <span>contact@plumberservices.com</span>
                    </li>
                    <li className="flex items-center gap-4">
                        <Phone size={20} className="text-blue-500 shrink-0" />
                        <span>+971 555 123 456</span>
                    </li>
                </ul>
            </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center text-gray-500 text-sm">
            © 2026 PLUMBER SERVICES. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
