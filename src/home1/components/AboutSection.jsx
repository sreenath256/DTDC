import ThemeButton from "../ui/ThemeButton";

const stats = [
    { value: '2.5', suffix: 'K+', label: 'Total Bookings' },
    { value: '300', suffix: '+', label: 'Models In Stock' },
    { value: '99', suffix: '%', label: 'Happy Clients' },
    { value: '50', suffix: '+', label: 'Daily Bookings' },
];

const AboutSection = () => {
    return (
        <section className="w-full bg-[#0d0d0d] flex flex-col md:flex-row py-16 md:py-24 px-6 md:px-10">
            <div className="md:w-[20%] w-full container mx-auto">

                <div className="flex items-start gap-3 shrink-0 pt-2">
                    <span className="w-6 h-0.5 bg-primary mt-2" />
                    <span className="text-primary text-xs md:text-sm font-semibold tracking-[0.2em] uppercase">
                        About Us
                    </span>
                </div>
            </div>
            <div className="container mx-auto md:w-[80%] w-full">
                {/* Top Row: Label + Heading */}
                <div className="flex flex-col md:flex-row gap-8 md:gap-16 lg:gap-24">
                    {/* Left: ABOUT US label */}

                    {/* Right: Heading */}
                    <h2 className="text-white text-2xl md:text-4xl lg:text-6xl font- leading-snug tracking-tight max-w-3xl">
                        Leading Logistics & Freight Forwarding Company
                    </h2>
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mt-14 md:mt-20">
                    {stats.map((stat) => (
                        <div key={stat.label} className="flex flex-col">
                            <div className="flex items-baseline">
                                <span className="text-white text-4xl md:text-5xl lg:text-6xl  tracking-tight">
                                    {stat.value}
                                </span>
                                <span className="text-primary text-4xl md:text-5xl lg:text-6xl  tracking-tight">
                                    {stat.suffix}
                                </span>
                            </div>
                            <span className="text-white/50 text-xs md:text-sm mt-2 tracking-wide">
                                {stat.label}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Bottom Row: Description + Button */}
                <div className="flex flex-col md:flex-row items-start md:items-end justify-between mt-14 md:mt-20 gap-8">
                    {/* Description */}
                    <p className="text-white/40 text-sm md:text-base leading-relaxed max-w-xl">
                        DTDC Qatar is not just a shipping company, we are your end-to-end logistics growth partner. From the moment your cargo is ready to move until it reaches its final destination, we handle everything: freight forwarding, customs clearance, warehousing, distribution, and last-mile delivery.
                    </p>

                    {/* Learn More Button */}
                    <ThemeButton text="Learn More" variant="secondary" />
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
