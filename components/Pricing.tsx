import React from 'react';

const Pricing = () => {
  return (
    <section className="bg-white py-24 px-6 md:px-16 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
       
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#0b0e14] mb-4">
              Really Simple Pricing
            </h2>
            <p className="text-gray-500 font-medium">No Hidden Fees, No Limits</p>
          </div>

          <div className="mt-8 md:mt-0 flex items-center bg-gray-50 p-1 rounded-xl shadow-inner">
            <button className="bg-[#ffb076] text-[#1a1a1a] px-8 py-3 rounded-lg font-bold shadow-sm transition">
              Monthly
            </button>
            <button className="text-gray-400 px-8 py-3 font-bold hover:text-gray-600 transition">
              Yearly
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="bg-white rounded-3xl p-10 border border-gray-100 transition group shadow-sm">
            <div className="flex justify-between items-start mb-8">
              <div className="flex items-baseline">
                <span className="text-2xl font-bold text-[#0b0e14]">$</span>
                <span className="text-5xl font-bold text-[#0b0e14]">99</span>
                <span className="text-gray-400 ml-1 font-medium">/mo</span>
              </div>
              <span className="text-xs font-black uppercase tracking-widest text-gray-400">Free</span>
            </div>
            <hr className="border-gray-100 mb-8" />
            <ul className="space-y-5 mb-10">
              {['1 Users', 'SaaS Metrics', 'Team Collaboration', 'Upload Your Document', 'Export PDF'].map((item) => (
                <li key={item} className="flex items-center gap-3 text-[#1a1a1a] font-medium text-sm">
                  <span className="w-5 h-5 rounded-full border border-gray-300 flex items-center justify-center text-[10px] text-orange-400">✔</span>
                  {item}
                </li>
              ))}
            </ul>
            <button className="w-full py-4 rounded-xl border-2 border-[#1a1a1a] font-bold text-[#1a1a1a] flex items-center justify-center gap-2 hover:bg-[#1a1a1a] hover:text-white transition">
              Start 14 Days Trial <span className="text-lg">↗</span>
            </button>
            <p className="text-center text-xs text-gray-400 mt-4">No credit card required</p>
          </div>

          <div className="bg-white rounded-3xl p-10 shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-gray-100 transform md:-translate-y-4 z-10">
            <div className="flex justify-between items-start mb-8">
              <div className="flex items-baseline">
                <span className="text-2xl font-bold text-[#0b0e14]">$</span>
                <span className="text-5xl font-bold text-[#0b0e14]">49</span>
                <span className="text-gray-400 ml-1 font-medium">/mo</span>
              </div>
              <span className="text-xs font-black uppercase tracking-widest text-[#0b0e14]">Basic</span>
            </div>
            <hr className="border-gray-100 mb-8" />
            <ul className="space-y-5 mb-10">
              {['1 Users', 'SaaS Metrics', 'Team Collaboration', 'Upload Your Document', 'Export PDF'].map((item) => (
                <li key={item} className="flex items-center gap-3 text-[#1a1a1a] font-medium text-sm">
                  <span className="w-5 h-5 rounded-full border border-gray-300 flex items-center justify-center text-[10px] text-orange-400">✔</span>
                  {item}
                </li>
              ))}
            </ul>
            <button className="w-full py-4 rounded-xl bg-[#2db28a] font-bold text-white flex items-center justify-center gap-2 hover:bg-[#249673] transition shadow-lg shadow-[#2db28a]/20">
              Start 14 Days Trial <span className="text-lg">↗</span>
            </button>
            <p className="text-center text-xs text-gray-400 mt-4">No credit card required</p>
          </div>

          <div className="bg-white rounded-3xl p-10 border border-gray-100 transition shadow-sm">
            <div className="flex justify-between items-start mb-8">
              <div className="flex items-baseline">
                <span className="text-2xl font-bold text-[#0b0e14]">$</span>
                <span className="text-5xl font-bold text-[#0b0e14]">69</span>
                <span className="text-gray-400 ml-1 font-medium">/mo</span>
              </div>
              <span className="text-xs font-black uppercase tracking-widest text-gray-400">Pro</span>
            </div>
            <hr className="border-gray-100 mb-8" />
            <ul className="space-y-5 mb-10">
              {['1 Users', 'SaaS Metrics', 'Team Collaboration', 'Upload Your Document', 'Export PDF'].map((item) => (
                <li key={item} className="flex items-center gap-3 text-[#1a1a1a] font-medium text-sm">
                  <span className="w-5 h-5 rounded-full border border-gray-300 flex items-center justify-center text-[10px] text-orange-400">✔</span>
                  {item}
                </li>
              ))}
            </ul>
            <button className="w-full py-4 rounded-xl border-2 border-[#1a1a1a] font-bold text-[#1a1a1a] flex items-center justify-center gap-2 hover:bg-[#1a1a1a] hover:text-white transition">
              Start 14 Days Trial <span className="text-lg">↗</span>
            </button>
            <p className="text-center text-xs text-gray-400 mt-4">No credit card required</p>
          </div>

        </div>
      </div>
      <img 
        src="/images/arrow image.png" 
        alt="Decorative arrow" 
        className="absolute bottom-0 left-0 w-48 md:w-64 pointer-events-none"
      />
    </section>
  );
};

export default Pricing;