import React from 'react';
import ThemeButton from '../ui/ThemeButton';
import { image1 } from '../../assets';

const CTASection = () => {
  // Replace this URL with your actual drone image asset
  const imageUrl = image1;

  return (
    <div className="min-h-screen bg-[#0a0a0a] p-4 md:p-10 flex items-center justify-center font-sans">
      
      {/* Main Card Container */}
      <div className="relative w-full container mx-auto rounded-[2rem] md:rounded-[2.5rem] overflow-hidden bg-primary shadow-2xl flex flex-col md:flex-row items-center gap-10 md:gap-16 p-8 md:p-16 lg:p-20">
        
        {/* Ambient Blurred Background Effect */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center blur-[100px] opacity-40 scale-125"
            style={{ backgroundImage: `url(${imageUrl})`}}
          />
          {/* Dark gradient overlay to ensure text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/30 to-black/70" />
        </div>

        {/* Left Column: Text Content */}
        <div className="relative z-10 flex-1 flex flex-col items-start w-full">
          
          <h2 className="text-4xl md:text-6xl tracking-tight mb-6 drop-shadow-lg text-white">
          Everything You Should Know About Cargo Logistics
            
          </h2>
          
          <p className="text-lg  text-gray-200 leading-relaxed font-light drop-shadow-md mb-5">
         Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae, rem fugiat, sunt laboriosam dolorem ullam 
         voluptatibus amet aliquam tenetur sed facilis. Beatae, consectetur? Commodi distinctio expedita ipsam vero est laudantium.
          </p>
          
          {/* Custom Button */}
          <ThemeButton text="Know more" variant="secondary" />

        </div>

        {/* Right Column: Image */}
        <div className="relative z-10 w-full md:w-[50%] lg:w-[55%]">
          <div className="relative w-full aspect-[4/3] md:aspect-[3/2] rounded-[1.5rem] overflow-hidden shadow-2xl">
            <img 
              src={imageUrl} 
              alt="Drone delivering a package over a desert" 
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>

      </div>
    </div>
  );
};

export default CTASection;