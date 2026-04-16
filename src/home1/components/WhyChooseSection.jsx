import React from 'react';

const features = [
    {
        title: "Global Network",
        description: "Extensive worldwide coverage ensuring your cargo reaches any destination across the globe efficiently.",
        icon: (
            <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        )
    },
    {
        title: "Fast & Reliable",
        description: "Optimized routing and dedicated fleets guarantee on-time delivery every single time.",
        icon: (
            <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
        )
    },
    {
        title: "Secure Handling",
        description: "Advanced tracking and careful handling protocols keep your shipments safe from pickup to drop-off.",
        icon: (
            <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
        )
    },
    {
        title: "24/7 Support",
        description: "Our dedicated customer service team is always available to help you with your logistics needs.",
        icon: (
            <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
        )
    }
];

const WhyChooseSection = () => {
    return (
        <section className="w-full bg-[#0a0a0a] py-20 md:py-32 px-6 md:px-10">
            <div className="container mx-auto max-w-7xl">
                {/* Header Area */}
                <div className="flex flex-col items-center text-center mb-16 md:mb-24">
                    <div className="flex items-center gap-3 mb-6">
                        <span className="w-8 h-0.5 bg-primary" />
                        <span className="text-primary text-sm tracking-[0.2em] uppercase">
                            Why Choose Us
                        </span>
                        <span className="w-8 h-0.5 bg-primary" />
                    </div>
                    <h2 className="text-white text-3xl md:text-5xl lg:text-6xl tracking-tight max-w-3xl">
                        Delivering Excellence in <br className="hidden md:block" />
                        <span className="text-gray-400 font-light">Every Shipment</span>
                    </h2>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
                    {features.map((feature, index) => (
                        <div 
                            key={index}
                            className="flex flex-col items-start p-8 rounded-[2rem] bg-[#111111] border border-white/5 hover:border-primary/30 hover:bg-[#151515] hover:-translate-y-2 transition-all duration-300 group shadow-lg"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center mb-8 group-hover:bg-primary/10 transition-colors duration-300">
                                {feature.icon}
                            </div>
                            <h3 className="text-white text-2xl font-semibold mb-4 tracking-wide group-hover:text-primary transition-colors duration-300">
                                {feature.title}
                            </h3>
                            <p className="text-gray-400 text-sm md:text-base leading-relaxed font-light">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseSection;
