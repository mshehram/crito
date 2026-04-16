import React from 'react';

const LogoCloud = () => {
  const logos: string[] = ["BlueBay", "Fintech", "Mertru", "All Pay", "Global", "NextGen"];
  
  return (
    <div className="py-16 bg-white border-y border-gray-100 flex flex-wrap justify-center gap-12 items-center px-10 grayscale opacity-50">
      {logos.map((logo) => (
        <span key={logo} className="text-2xl font-extrabold text-slate-400 italic">
          {logo}
        </span>
      ))}
    </div>
  );
};

export default LogoCloud;