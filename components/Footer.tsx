import React from 'react';
import Image from 'next/image';

const Footer = () => {
  return (
    <footer className="bg-[#0b0e14] text-white pt-20 pb-10 px-6 md:px-16 overflow-hidden relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-16 border-b border-gray-800 pb-16">
          <h2 className="text-3xl md:text-4xl font-bold max-w-md leading-tight">
            Get Started By Downloading Apps
          </h2>
          <div className="flex w-full md:w-[450px] bg-white rounded-lg overflow-hidden p-1">
            <input 
              type="email" 
              placeholder="@your email address..." 
              className="flex-1 px-4 py-3 text-gray-800 outline-none"
            />
            <button className="bg-[#ffb076] text-[#1a1a1a] px-8 py-3 rounded-md font-bold flex items-center gap-2 hover:bg-[#ffa056] transition text-sm whitespace-nowrap">
              Start Trial <span className="text-lg">↗</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Image 
                src="/images/image.png" 
                alt="logo" 
                width={120} 
                height={120} 
              />
            </div>
            <div className="flex gap-4 text-gray-400 text-sm font-medium">
              <span>FB</span> / <span>Tw</span> / <span>Li</span>
            </div>
            <p className="text-gray-500 text-xs">
              Copyright © 2021 Lobar.net
            </p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Wp Afinar</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition">About</a></li>
              <li><a href="#" className="hover:text-white transition">Terms of Use</a></li>
              <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition">How It Works</a></li>
              <li><a href="#" className="hover:text-white transition">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Support</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition">Support Carrier</a></li>
              <li><a href="#" className="hover:text-white transition">24h Service</a></li>
              <li><a href="#" className="hover:text-white transition">Quick Chat</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Contact</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition">WhatsApp</a></li>
              <li><a href="#" className="hover:text-white transition">Support 24</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-32 h-32 opacity-20 pointer-events-none">
        <div className="w-full h-full border-l-4 border-b-4 border-orange-300 rounded-bl-full transform -translate-x-10 translate-y-10 scale-150"></div>
      </div>
       <img 
        src="/images/arrow image.png" 
        alt="Decorative arrow" 
        className="absolute bottom-0 left-0 w-48 md:w-64 pointer-events-none"
      />
    </footer>
  );
};

export default Footer;