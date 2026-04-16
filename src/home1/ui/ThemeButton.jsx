const ThemeButton = ({ text = "Learn More", variant = "primary", className }) => {
    // Primary: Solid primary red background, white text. Arrow circle is white.
    // Secondary: For black/dark backgrounds. Bordered, white text. Arrow circle is primary red on hover.

    const isPrimary = variant === 'primary';

    const baseClasses = "group flex items-center justify-between gap-4 transition-colors duration-300 rounded-full pl-6 pr-1.5 py-1.5 font-semibold text-sm shrink-0 cursor-pointer";
    
    const primaryClasses = "bg-primary hover:bg-primary/90 text-white";
    const secondaryClasses = "border border-white/20 hover:border-primary text-white bg-transparent";

    const circleBaseClasses = "w-8 h-8 rounded-full flex items-center justify-center transform group-hover:rotate-45 transition-all duration-300";
    
    const circlePrimaryClasses = "bg-white text-primary";
    const circleSecondaryClasses = "bg-white/10 text-white group-hover:bg-primary group-hover:text-white";

    return (
        <a href="#" className={`${baseClasses} ${isPrimary ? primaryClasses : secondaryClasses} ${className}`}>
            <span>{text}</span>
            <div className={`${circleBaseClasses} ${isPrimary ? circlePrimaryClasses : circleSecondaryClasses}`}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="19" x2="19" y2="5"></line>
                    <polyline points="9 5 19 5 19 15"></polyline>
                </svg>
            </div>
        </a>
    );
};

export default ThemeButton;
