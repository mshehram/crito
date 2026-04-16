import React from 'react';

const Testimonials = () => {
  const reviews = [
    { name: "Leslie Alexander", title: "Superb!", img: "/images/client-1.png" },
    { name: "Darlene Robertson", title: "Really happy with sosaon!", img: "/images/client-2.png" },
    { name: "Wade Warren", title: "10/10, Amazing!!!", img: "/images/client-3.png" },
    { name: "Ronald Richards", title: "Superb!", img: "/images/client-4.png" },
    { name: "Kathryn Murphy", title: "Really happy with sosaon!", img: "/images/client-5.png" },
    { name: "Devon Lane", title: "10/10, Amazing!!!", img: "/images/client-6.png" },
  ];

  return (
    <section 
      className="relative py-24 px-6 overflow-hidden"
      style={{
        background: `radial-gradient(circle at 10% 10%, #fdf9e1 0%, transparent 35%), 
                    radial-gradient(circle at 90% 90%, #e0f2fe 0%, transparent 35%), 
                    #f8fff9`
      }}
    >
      <div className="max-w-[1200px] mx-auto relative z-10">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#0b0e14] leading-tight">
            Check What's Our Client <br /> Say About Us
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
          {reviews.map((user, index) => (
            <div 
              key={index} 
              className={`bg-white/80 backdrop-blur-md p-8 rounded-[2.5rem] shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-white 
                ${index % 3 === 1 ? 'lg:mt-8' : ''} 
                ${index % 2 === 1 && index % 3 !== 1 ? 'md:mt-6 lg:mt-0' : ''}`}
            >
              <div className="flex text-orange-400 mb-5 gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.286 3.957c.3.921-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.175 0l-3.37 2.448c-.784.57-1.838-.197-1.539-1.118l1.285-3.957a1 1 0 00-.364-1.118L2.207 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" />
                  </svg>
                ))}
              </div>

              <h3 className="font-bold text-xl mb-4 italic text-[#0b0e14]">{user.title}</h3>
              
              <p className="text-gray-500 text-base leading-relaxed mb-8">
                "You made it so simple. My new site is so much faster and easier to work with than my old site."
              </p>

              <div className="flex items-center gap-4">
                <img src={user.img} alt="client" className="w-12 h-12 rounded-full object-cover bg-gray-100 border-2 border-white shadow-sm" />
                <div>
                  <p className="font-bold text-sm text-[#0b0e14]">{user.name}</p>
                  <p className="text-xs text-gray-400 font-medium tracking-wide uppercase">Founder</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;