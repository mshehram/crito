import React from 'react';

const FeaturesSection = () => {
  const stats = [
    { icon: "📈", value: "40%", label: "Sale Increase", showIcon: true },
    { icon: "", value: "95%", label: "Customer Feedback", showIcon: false },
    { icon: "", value: "80k", label: "Revenue Increase", showIcon: false },
  ];

  const features = [
    {
      title: "Manage smartly",
      desc: "Stay on top of your task lists and stay in touch with what's happening",
    },
    {
      title: "B2C communicate",
      desc: "Stay on top of your task lists and stay in touch with what's happening",
    },
    {
      title: "Quick report",
      desc: "Stay on top of your task lists and stay in touch with what's happening",
    },
  ];

  return (
    <section 
      className="relative min-h-screen pt-20 overflow-hidden flex flex-col"
      style={{
        background: `radial-gradient(circle at 5% 5%, #fdf9e1 0%, transparent 30%), 
                    radial-gradient(circle at 95% 5%, #e0f2fe 0%, transparent 30%), 
                    #f2fde4`
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-16 relative z-10 w-full mb-12">
        <p className="text-center text-gray-500 font-medium text-sm mb-12 tracking-wide">
          Huge response from our clients
        </p>
        
        <div className="flex flex-wrap justify-center gap-6">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="bg-white/80 backdrop-blur-md rounded-[2.5rem] p-8 flex items-center shadow-sm border border-white h-[120px] w-full md:w-[280px]"
            >
              <div className="flex items-center gap-4">
                {stat.showIcon && <div className="text-2xl">{stat.icon}</div>}
                <div>
                  <h3 className="text-3xl font-black text-[#0b0e14] leading-none mb-1">{stat.value}</h3>
                  <p className="text-gray-400 font-semibold text-xs uppercase tracking-wider">{stat.label}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 items-end flex-1 w-full max-w-[1440px] mx-auto">
        <div className="px-6 md:pl-16 pb-12 lg:pb-24">
          <h2 className="text-5xl md:text-6xl xl:text-7xl font-bold text-[#0b0e14] mb-12 leading-[1.1] tracking-tight">
            Best Features <br className="hidden md:block" /> For Project <br className="hidden md:block" /> Management.
          </h2>

          <div className="space-y-10">
            {features.map((feature, index) => (
              <div key={index} className="flex gap-5">
                <div className="mt-1.5 flex-shrink-0">
                  <div className="w-5 h-5 rounded-full border-2 border-orange-200 flex items-center justify-center">
                    <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                  </div>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-[#0b0e14] mb-2">{feature.title}</h4>
                  <p className="text-gray-500 max-w-sm text-base leading-relaxed">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full flex justify-end items-end h-full">
         
            
              <img 
                src="/images/feature.png" 
                alt="Dashboard" 
                className="w-full h-full object-cover object-left-top rounded-tl-[3rem]"
              />
            
        
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;