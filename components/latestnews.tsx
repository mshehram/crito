import React from 'react';

const NewsSection = () => {
  const news = [
    {
      image: "/images/news.png",
      title: "Why your client needs a responsive website",
      date: "April 30, 2026",
    },
    {
      image: "/images/news.png",
      title: "Why your client needs a responsive website",
      date: "April 30, 2026",
    },
  ];
  return (
    <section className="bg-white pt-20 px-6 md:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#0b0e14] mb-16">
          Our Latest News
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-24">
          {news.map((item, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="rounded-[2rem] overflow-hidden mb-6 shadow-lg">
                <img 
                  src={item.image} 
                  alt="News" 
                  className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="text-xl font-bold text-[#0b0e14] mb-4">
                {item.title}
              </h3>
              <div className="flex justify-between items-center border-t border-gray-100 pt-4">
                <button className="flex items-center gap-2 font-semibold text-sm hover:gap-3 transition-all">
                  Read More 
                  <span className="text-lg">↗</span>
                </button>
                <span className="text-gray-400 text-sm">
                  {item.date}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="relative pt-10">
          <div className="relative z-10 rounded-[2rem] overflow-hidden">
            <img 
              src="/images/news image.png" 
              alt="Dashboard" 
              className="w-full h-auto"
            />
          </div>
         </div>
      </div>
    </section>
  );
};

export default NewsSection;