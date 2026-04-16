import React from 'react';
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="w-full bg-[#fbfbfb] border-t border-gray-100 pt-20 pb-10 px-6 md:px-10">
            <div className="container mx-auto">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16 mb-16">
                    
                    {/* Column 1: Brand & About */}
                    <div className="flex flex-col items-start w-full">
                        {/* Logo text for visibility on white */}
                        <a href="#" className="text-[#0a0a0a] text-3xl font-bold tracking-tight mb-6">
                            <img src="/dtdc_logo.png" className='w-52' alt="" />
                        </a>
                        <p className="text-gray-600 text-sm leading-relaxed mb-8 pr-4">
                            Your trusted end-to-end logistics growth partner in Qatar. We streamline freight, customs, and warehousing with unmatched reliability.
                        </p>
                        {/* Social Icons */}
                        <div className="flex items-center gap-4">
                                <a 
                                    href="#" 
                                    className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:text-white hover:bg-primary hover:border-primary transition-all duration-300 shadow-sm"
                                >
                                   <FaFacebook />
                                </a>

                                <a 
                                    href="#" 
                                    className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:text-white hover:bg-primary hover:border-primary transition-all duration-300 shadow-sm"
                                >
                                   <FaTwitter />
                                </a>

                                <a 
                                    href="#" 
                                    className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:text-white hover:bg-primary hover:border-primary transition-all duration-300 shadow-sm"
                                >
                                   <FaLinkedin />
                                </a>

                                <a 
                                    href="#" 
                                    className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:text-white hover:bg-primary hover:border-primary transition-all duration-300 shadow-sm"
                                >
                                   <FaInstagram />
                                </a>
                        </div>
                    </div>

                    {/* Column 2: Services */}
                    <div className="flex flex-col">
                        <h4 className="text-[#0a0a0a] text-lg font-bold mb-6 tracking-wide">Our Services</h4>
                        <ul className="flex flex-col gap-4">
                            {['Freight Forwarding', 'Customs Clearance', 'Warehousing & Storage', 'Packing & Relocation', 'Supply Chain Consulting'].map((link, idx) => (
                                <li key={idx}>
                                    <a href="#" className="text-gray-500 hover:text-primary text-sm font-medium transition-colors duration-300 flex items-center gap-2 group">
                                        <span className="w-1.5 h-1.5 rounded-full bg-gray-300 group-hover:bg-primary transition-colors duration-300"></span>
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Quick Links */}
                    <div className="flex flex-col">
                        <h4 className="text-[#0a0a0a] text-lg font-bold mb-6 tracking-wide">Company</h4>
                        <ul className="flex flex-col gap-4">
                            {['About Us', 'Global Network', 'Careers', 'News & Insights', 'Contact Us'].map((link, idx) => (
                                <li key={idx}>
                                    <a href="#" className="text-gray-500 hover:text-primary text-sm font-medium transition-colors duration-300 flex items-center gap-2 group">
                                        <span className="w-1.5 h-1.5 rounded-full bg-gray-300 group-hover:bg-primary transition-colors duration-300"></span>
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 4: Newsletter/Contact */}
                    <div className="flex flex-col">
                        <h4 className="text-[#0a0a0a] text-lg font-bold mb-6 tracking-wide">Get In Touch</h4>
                        
                        <div className="flex flex-col gap-4 mb-8">
                            <a href="mailto:info@dtdc.com" className="text-gray-500 hover:text-primary text-sm flex items-center gap-3 transition-colors duration-300">
                                <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                                info@dtdc.com
                            </a>
                            <a href="tel:+97400000000" className="text-gray-500 hover:text-primary text-sm flex items-center gap-3 transition-colors duration-300">
                                <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                                +974 0000 0000
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar Container */}
                <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-gray-400 text-sm">
                        &copy; {new Date().getFullYear()} DTDC Logistics. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6">
                        <a href="#" className="text-gray-400 hover:text-primary text-xs tracking-wide transition-colors duration-300">Privacy Policy</a>
                        <a href="#" className="text-gray-400 hover:text-primary text-xs tracking-wide transition-colors duration-300">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
