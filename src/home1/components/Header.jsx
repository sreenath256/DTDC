import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from './Sidebar';

const Header = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    // Prevent body scroll when sidebar is open
    useEffect(() => {
        if (isSidebarOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isSidebarOpen]);

    return (
        <>
            {/* Sidebar */}
            <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

            {/* ===== TOP NAVBAR ===== */}
            <nav className="flex items-center justify-between px-6 md:px-10 py-5">
                {/* Logo */}
                <Link to="/" className="text-white text-2xl md:text-3xl font-bold tracking-tight" style={{ fontFamily: "'Inter', sans-serif" }}>
                    <img src="dtdc_logo_white.png" className='w-52' alt="" />
                </Link>

                {/* Right side: Search + Hamburger */}
                <div className="flex items-center gap-3">
                    {/* Hamburger Menu Button */}
                    <button
                        onClick={() => setIsSidebarOpen(true)}
                        className="flex items-center justify-center w-11 h-11 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg hover:bg-white/20 transition-all duration-300 cursor-pointer"
                        aria-label="Open menu"
                    >
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                </div>
            </nav>
        </>
    );
};

export default Header;
