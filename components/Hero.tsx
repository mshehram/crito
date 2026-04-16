import React from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-br from-[#fcfce7] via-[#f0f9f1] to-[#e4f6fd] pt-20 px-6 md:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-left max-w-5xl">
          <h1 className="text-5xl md:text-7xl font-bold text-[#1a1a1a] leading-[1.1] tracking-tight">
            Get An Easy Way To <br /> Manages Your Business
          </h1>
          
          <p className="mt-6 text-gray-500 text-base md:text-lg leading-relaxed max-w-2xl">
            Providing all customer service within one software. Our landing page template works on all devices and we have completely redesigned the project management experience.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-8">
            <button className="flex items-center gap-2 bg-[#ffb076] text-[#1a1a1a] px-8 py-4 rounded-xl font-bold text-[15px] hover:bg-[#ffa056] transition shadow-sm">
              Request a Demo
              <ArrowUpRight className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                <div className="w-12 h-12 rounded-full border-2 border-white bg-gray-200 overflow-hidden relative">
                   <div className="bg-slate-400 w-full h-full" />
                </div>
                <div className="w-12 h-12 rounded-full border-2 border-white bg-gray-300 overflow-hidden relative">
                   <div className="bg-slate-500 w-full h-full" />
                </div>
                <div className="w-12 h-12 rounded-full border-2 border-white bg-gray-400 overflow-hidden relative">
                   <div className="bg-slate-600 w-full h-full" />
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <div>
                  <div className="font-bold text-xl leading-none">38,482</div>
                  <div className="text-gray-400 text-xs mt-1">Happy Users</div>
                </div>
                <div className="w-[1px] h-10 bg-gray-200"></div>
                <div>
                  <div className="font-bold text-xl leading-none">4.8/5</div>
                  <div className="text-yellow-400 text-xs mt-1 flex items-center gap-1">
                    ★★★★★ <span className="text-gray-400 font-normal">Rating</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 w-full relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/40 blur-[120px] rounded-full -z-0"></div>
          
          <div className="relative z-10 rounded-t-[40px] overflow-hidden">
            <Image 
              src="/images/feature image hero.png" 
              alt="Dashboard Preview" 
              width={1400} 
              height={800} 
              className="w-full h-auto drop-shadow-2xl"
            />
          </div>

          <div className="absolute right-[-10%] top-[20%] w-[300px] h-[300px] border-[2px] border-white/20 rounded-full flex items-center justify-center -z-0">
             <div className="w-[200px] h-[200px] border-[2px] border-white/20 rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;