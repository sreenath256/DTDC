import React from 'react';
import ThemeButton from '../ui/ThemeButton';

const blogPosts = [
    {
        id: 1,
        title: "The Future of Global Supply Chain Resilience in 2026",
        excerpt: "Discover how advanced tracking and AI are reshaping the logistics landscape and preventing major disruptions.",
        category: "Supply Chain",
        date: "April 10, 2026",
        image: "https://images.unsplash.com/photo-1695222833131-54ee679ae8e5?q=80&w=1682&auto=format&fit=crop",
    },
    {
        id: 2,
        title: "5 Strategies to Optimize Your Warehousing Operations",
        excerpt: "Learn the latest practices for maximizing warehouse space, improving labor efficiency, and reducing overhead.",
        category: "Warehousing",
        date: "April 02, 2026",
        image: "https://images.unsplash.com/photo-1553413077-190dd305871c?q=80&w=2070&auto=format&fit=crop",
    },
    {
        id: 3,
        title: "Understanding New Customs Regulations in the Middle East",
        excerpt: "A comprehensive guide to navigating recent shifts in cross-border trade policies to keep your cargo moving.",
        category: "Customs & Compliance",
        date: "March 25, 2026",
        image: "https://images.unsplash.com/photo-1573030889348-c6b0f8b15e40?q=80&w=2675&auto=format&fit=crop",
    }
];

const BlogsSection = () => {
    return (
        <section className="w-full bg-white py-20 md:py-32 px-6 md:px-10">
            <div className="container mx-auto">
                {/* Header Area */}
                <div className="flex flex-col md:flex-row md:items-end justify-between  gap-8 mb-16 md:mb-20">
                    <div className="flex flex-col items-start w-full md:w-2/3">
                        <div className="flex items-center gap-3 mb-6">
                            <span className="w-8 h-0.5 bg-primary" />
                            <span className="text-primary text-sm tracking-[0.2em] uppercase font-semibold">
                                Insights & News
                            </span>
                        </div>
                        <h2 className="text-[#0a0a0a] text-3xl md:text-5xl lg:text-6xl tracking-tight leading-[1.1]">
                            Stay Updated with Our <br className="hidden md:block"/> Latest Industry Trends
                        </h2>
                    </div>

                    <ThemeButton className="w-fit" text="View All Articles" variant="primary" />
                    {/* <div className='flex w-full justify-start'>
                    </div> */}
                    
                </div>

                {/* Blogs Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
                    {blogPosts.map((post) => (
                        <article 
                            key={post.id} 
                            className="flex flex-col group cursor-pointer bg-[#fafafa] rounded-[2.5rem] overflow-hidden border border-gray-200 hover:shadow-2xl hover:shadow-black/5 transition-all duration-500 hover:-translate-y-2"
                        >
                            {/* Image Container */}
                            <div className="relative w-full h-[260px] overflow-hidden">
                                <img 
                                    src={post.image} 
                                    alt={post.title} 
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
                                />
                                
                            </div>

                            {/* Content Segment */}
                            <div className="flex flex-col flex-1 p-8 md:p-10">
                                <span className="text-gray-400 text-xs sm:text-sm mb-4 font-semibold tracking-wide uppercase">{post.date}</span>
                                
                                <h3 className="text-[#0a0a0a] text-xl md:text-2xl font-bold leading-snug mb-4 group-hover:text-primary transition-colors duration-300 line-clamp-2">
                                    {post.title}
                                </h3>
                                
                                <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-8 flex-1 line-clamp-3">
                                    {post.excerpt}
                                </p>

                                <div className="flex items-center gap-3 text-[#0a0a0a] group-hover:text-primary transition-colors duration-300 font-bold text-sm uppercase tracking-wide">
                                    <span>Read Article</span>
                                    <svg className="w-5 h-5 transform group-hover:translate-x-1.5 transition-transform duration-300" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BlogsSection;
