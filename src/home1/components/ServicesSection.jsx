import React, { useState, useEffect, useRef } from 'react';
import { Service1, Service2, Service3, Service4, Service5 } from '../../assets';

const servicesData = [
  {
    id: 1,
    title: 'Freight Forwarding',
    description: 'Move cargo across air, sea, and land with speed and precision. We handle international and regional freight for businesses of all sizes.',
    image: Service1,
  },
  {
    id: 2,
    title: 'Customs Clearance',
    description: "Navigate Qatar's customs regulations with zero stress. Our experts handle every document, duty, and compliance requirement, so your cargo never sits idle at the border.",
    image: Service2,
  },
  {
    id: 3,
    title: 'Warehousing & Distribution',
    description: 'Secure, scalable, and strategically located. Our warehousing and 3PL solutions keep your inventory moving efficiently from storage to final delivery.',
    image: Service3,
  },
  {
    id: 4,
    title: 'Packing & Relocation',
    description: 'Moving your home or office? We make international relocation smooth, safe, and stress-free, for individuals and corporations alike.',
    image: Service4,
  },
  {
    id: 5,
    title: 'Value-Added Logistics Services',
    description: 'We go beyond transportation. Our value-added services ensure your cargo arrives in perfect condition, fully documented, inspected, and ready.',
    image: Service5,
  }
];

// Lerp utility for buttery smooth scrolling
const lerp = (a, b, t) => a + (b - a) * t;

const ServicesSection = () => {
  const [rawProgress, setRawProgress] = useState(0);
  const smoothProgress = useRef(0);
  const [displayProgress, setDisplayProgress] = useState(0);
  const containerRef = useRef(null);
  const rafRef = useRef(null);

  // Track the raw scroll position within the container
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const { top, height } = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const scrollDistance = -top;
      const maxScroll = height - windowHeight;
      const progress = Math.max(0, Math.min(1, scrollDistance / maxScroll));
      setRawProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth out the raw scroll progress using requestAnimationFrame
  useEffect(() => {
    const LERP_FACTOR = 0.07; 

    const tick = () => {
      smoothProgress.current = lerp(smoothProgress.current, rawProgress, LERP_FACTOR);
      setDisplayProgress(smoothProgress.current);
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [rawProgress]);

  const n = servicesData.length;

  return (
    <div
      ref={containerRef}
      className="relative bg-[#111111]"
      style={{ height: `${n * 100}vh` }}
    >
      <div className="sticky top-0 h-screen p-4 md:p-10 flex flex-col items-center justify-center overflow-hidden">

        {/* Section Header */}
        <div className="w-full container mx-auto mb-8 md:mb-10 mt-10 md:mt-0">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <div className="flex items-center gap-3 mb-4">
                        <span className="w-6 h-0.5 bg-primary" />                   
                        <span className="text-primary text-xs md:text-sm font-semibold tracking-[0.2em] uppercase">
                            Our Services
                        </span>
                    </div>
                    <h2 className="text-white text-3xl md:text-4xl lg:text-5xl tracking-tight max-w-2xl font-semibold">
                        Comprehensive Logistics Solutions
                    </h2>
                </div>
                <p className="text-gray-400 text-sm md:text-base max-w-lg font-light leading-relaxed">
                    From global freight forwarding to tailored packing and warehousing, our end-to-end services ensure your goods arrive safely and on time.
                </p>
            </div>
        </div>

        {/* Relative wrapper holding absolute cards */}
        <div className="relative w-full max-w-6xl mx-auto h-[65vh] md:h-[70vh]">

          {servicesData.map((service, index) => {
            // Determine the scroll range where THIS card slides up
            const segmentSize = 1 / (n - 1); 
            const startProgress = (index - 1) * segmentSize;
            const endProgress = index * segmentSize;

            let slideAmount = 0;

            if (index === 0) {
              slideAmount = 1; 
            } else {
              if (displayProgress <= startProgress) {
                slideAmount = 0;
              } else if (displayProgress >= endProgress) {
                slideAmount = 1;
              } else {
                slideAmount = (displayProgress - startProgress) / segmentSize;
              }
            }

            // Cards start at 100% (hidden at bottom) and slide up to exactly 0% (perfectly overlapping)
            const yPercent = (1 - slideAmount) * 100;

            return (
              <div
                key={service.id}
                className="absolute top-0 left-0 w-full h-full rounded-3xl overflow-hidden bg-cover bg-center"
                style={{
                  backgroundImage: `url(${service.image})`,
                  zIndex: index, 
                  // Removed the pixel offset so it aligns flush at the top
                  transform: `translateY(${yPercent}%)`,
                  willChange: 'transform',
                }}
              >
                {/* Dark Overlay for text legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/60" />

                {/* Card Content */}
                <div className="relative h-full flex flex-col p-6 md:p-12 text-white">
                  
                  {/* Subtle Number Tag */}
                  <div className="flex items-center gap-3 mb-8 md:mb-12 opacity-80">
                    <span className="w-8 h-[1px] bg-white"></span>
                    <span className="font-semibold text-sm tracking-[0.2em] uppercase">Service 0{index + 1}</span>
                  </div>

                  {/* Text Details */}
                  <div className="flex flex-col max-w-4xl">
                    <h2 className="text-4xl md:text-6xl tracking-tight mb-6 drop-shadow-lg">
                      {service.title}
                    </h2>
                    
                    <p className="text-lg md:text-xl text-gray-200 leading-relaxed font-light drop-shadow-md">
                      {service.description}
                    </p>
                  </div>

                </div>
              </div>
            );
          })}

        </div>
      </div>
    </div>
  );
};

export default ServicesSection;