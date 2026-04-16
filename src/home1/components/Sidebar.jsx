import { useEffect, useRef } from 'react';

const navLinks = [
  { label: 'Home', href: '#' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Locations', href: '#locations' },
  { label: 'Blogs', href: '#blogs' },
  { label: 'Contact', href: '#contact' },
];

const Sidebar = ({ isOpen, onClose }) => {
  const sidebarRef = useRef(null);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <>
      {/* Backdrop overlay */}
      <div
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-400 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Sidebar Panel */}
      <aside
        ref={sidebarRef}
        className={`fixed top-0 right-0 z-50 h-full w-[320px] max-w-[85vw] bg-[#111111]/95 backdrop-blur-xl border-l border-white/10 shadow-2xl transform transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between px-7 py-6 border-b border-white/10">
          <img src="/dtdc_logo_white.png" className='w-48' alt="" />
          <button
            onClick={onClose}
            className="flex items-center justify-center w-10 h-10 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 transition-all duration-300 cursor-pointer group"
            aria-label="Close menu"
          >
            <svg
              className="w-5 h-5 text-white/70 group-hover:text-white transition-colors"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="px-5 py-6 flex flex-col gap-1 overflow-y-auto max-h-[calc(100vh-180px)]">
          {navLinks.map((link, index) => (
            <a
              key={link.label}
              href={link.href}
              onClick={onClose}
              className="group flex items-center justify-between px-3 py-3.5 rounded-xl text-white/75 hover:text-white hover:bg-white/5 transition-all duration-300"
              style={{
                transitionDelay: isOpen ? `${index * 40}ms` : '0ms',
                opacity: isOpen ? 1 : 0,
                transform: isOpen ? 'translateX(0)' : 'translateX(20px)',
                transition: `all 0.35s cubic-bezier(0.16, 1, 0.3, 1) ${isOpen ? index * 40 : 0}ms`,
              }}
            >
              <span className="text-[15px] font-medium tracking-wide">{link.label}</span>
              <svg
                className="w-4 h-4 text-white/20 group-hover:text-primary group-hover:translate-x-1 transition-all duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          ))}
        </nav>

        {/* Bottom CTA */}
        <div className="absolute bottom-0 left-0 right-0 px-6 pb-8 pt-3 bg-gradient-to-t from-[#111111] to-transparent">
          <a
            href="#"
            className="flex items-center justify-center gap-2 w-full px-5 py-3.5 bg-primary hover:bg-secondary text-white font-semibold text-sm rounded-xl transition-all duration-300"
          >
            Book a Car
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
