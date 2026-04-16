import { Link } from 'react-router-dom';
import Header from './Header';
import { Banner1 } from '../../assets';

const Hero = () => {
    return (
        <>
            <section className="relative w-full min-h-screen  overflow-hidden">
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                    <img
                        src={Banner1}
                        className="w-full h-full object-cover object-center"
                    />
                    {/* Dark overlay for better text readability */}
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black" />                </div>

                {/* Content Container */}
            <div className="relative z-10 flex flex-col min-h-screen">
                    <Header />


                    {/* ===== SPACER — push content down ===== */}
                    <div className="flex-1" />

                    {/* ===== HERO TEXT ===== */}
                    <div className="px-6 md:px-10 pb-8">

                        {/* CAR RENTAL label */}
                        <div className="flex items-center gap-3 mb-4">
                            <span className="w-6 h-0.5 bg-white" />
                            <span className="text-white text-xs md:text-sm font-semibold tracking-[0.2em] uppercase">
                                Logistics Service
                            </span>
                        </div>

                        {/* Main Heading */}
                        <h1
                            className="text-white text-4xl md:text-5xl lg:text-6xl leading-[1.1] tracking-tight max-w-2xl"
                        >
                            End-to-End Logistics Solutions in Qatar
                        </h1>
                        <p className="text-white text-sm md:text-base font-medium">
                            Freight. Customs. Warehousing. Delivered Seamlessly: One Partner, Total Logistics Control.
                        </p>
                    </div>

                    {/* ===== BOTTOM CTA STRIP ===== */}
                    <div className="grid grid-cols-1 md:grid-cols-2 border-t border-white/15">
                        {/* Book a Car */}
                        <a
                            href="/"
                            className="group flex items-center justify-between px-6 md:px-10 py-5 border-b md:border-b-0 md:border-r border-white/15 hover:bg-primary transition-all duration-300 cursor-pointer "
                        >
                            <span className="text-white/90 text-sm md:text-base font-medium">Book a Car</span>
                            <svg className="w-5 h-5 text-white/60 group-hover:text-white  group-hover:translate-x-1 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </a>

                        {/* Get in Touch */}
                        <a
                            href="#"
                            className="group flex items-center justify-between px-6 md:px-10 py-5 hover:bg-secondary transition-all duration-300"
                        >
                            <span className="text-white/90 text-sm md:text-base font-medium">Get in Touch</span>
                            <svg className="w-5 h-5 text-white/60 group-hover:text-white group-hover:translate-x-1 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </a>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Hero;
