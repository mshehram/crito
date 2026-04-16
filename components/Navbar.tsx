import React from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="w-full bg-gradient-to-r from-[#fcfce7] via-[#f0f9f1] to-[#e4f6fd] sticky top-0 z-50 border-b border-white/20">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between px-6 md:px-16 py-6">
        
        <div className="flex items-center gap-3">
          <Image 
            src="/images/image.png" 
            alt="logo icon" 
            width={120} 
            height={40} 
            className="object-contain"
          />
        </div>

        <div className="flex items-center gap-10">
          <div className="hidden lg:flex items-center space-x-10 text-lg font-semibold text-gray-700">
            <a href="#" className="hover:text-black transition-colors">About</a>
            <a href="#" className="hover:text-black transition-colors">Features</a>
            <a href="#" className="hover:text-black transition-colors">Pricing</a>
            <a href="#" className="hover:text-black transition-colors">Request demo</a>
            <a href="#" className="hover:text-black transition-colors">Contact</a>
          </div>

          <button className="flex items-center gap-2 bg-[#00a884] text-white px-8 py-3.5 rounded-full font-bold text-lg hover:bg-[#009676] transition-all shadow-lg shadow-[#00a884]/20">
            Get Started
            <ArrowUpRight className="w-5 h-5" />
          </button>
        </div>
        
      </div>
    </nav>
  );
};

export default Navbar;