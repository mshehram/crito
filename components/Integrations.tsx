import React from 'react';

const Integrations = () => {
  return (
    <section className="bg-white pt-24 px-6 md:px-16 relative overflow-hidden">
      <img 
        src="/images/arrow image.png" 
        alt="" 
        className="absolute right-0 top-1/3 w-64 md:w-80 lg:w-[450px] pointer-events-none z-0 translate-x-1/4"
      />
      
      <div className="max-w-[1400px] mx-auto relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl lg:text-6xl font-bold text-[#0b0e14] mb-4 max-w-4xl mx-auto leading-tight">
            Digitally Transform Your Workplace
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 mb-32">
          <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-[0_15px_50px_rgba(0,0,0,0.03)] flex flex-col items-center text-center border border-gray-50 transition-transform hover:scale-105">
            <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mb-6">
               <img src="/icons/engage.png" alt="Engage" className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-[#0b0e14]">Engage Customers</h3>
            <p className="text-gray-400 text-base lg:text-lg leading-relaxed">
              Providing all customer service within one software.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-[0_15px_50px_rgba(0,0,0,0.03)] flex flex-col items-center text-center border border-gray-50 transition-transform hover:scale-105">
            <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mb-6">
               <img src="/icons/team.png" alt="Team" className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-[#0b0e14]">Team Management</h3>
            <p className="text-gray-400 text-base lg:text-lg leading-relaxed">
              Providing all customer service within one software.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-[0_15px_50px_rgba(0,0,0,0.03)] flex flex-col items-center text-center border border-gray-50 transition-transform hover:scale-105">
            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-6">
               <img src="/icons/apps.png" alt="Apps" className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-[#0b0e14]">Apps Integration</h3>
            <p className="text-gray-400 text-base lg:text-lg leading-relaxed">
              Providing all customer service within one software.
            </p>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-24">
          <div className="flex-1 relative w-full flex justify-center">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-orange-100/20 rounded-full -z-10 border-[30px] border-orange-200/10"></div>
            <img 
              src="/images/mobile image.png" 
              alt="Mobile App Preview" 
              className="w-full max-w-[600px] drop-shadow-2xl object-contain" 
            />
          </div>

          <div className="flex-1 space-y-8">
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold text-[#0b0e14] leading-[1.1]">
              Add Integrations That Power Your Business
            </h2>
            <p className="text-gray-500 text-lg lg:text-xl leading-relaxed">
              Pellentesque habitant morbi tristique your task lists and stay senectus et netus et malesuada fames. Leo integer malesuada nunc vel risus commodo viverra.
            </p>
            <button className="bg-[#2db28a] text-white px-10 py-5 rounded-xl text-lg font-bold flex items-center gap-2 hover:bg-[#249673] transition-all shadow-lg shadow-[#2db28a]/20">
              Get Started Now <span className="text-lg">↗</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Integrations;