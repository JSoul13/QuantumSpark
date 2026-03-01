import React from 'react';
import { motion } from 'framer-motion';

const serviceCategories = [
    {
        category: "Internet Marketing",
        items: [
            { title: "Search Engine Optimization (SEO)", desc: "Elevate your digital footprint with our precision SEO engineering. We go beyond keywords, optimizing site architecture, schema markup, and high-authority link-building to ensure long-term visibility and organic dominance in an evolving search landscape." },
            { title: "Answer Engine Optimization (AEO)", desc: "Position your brand as the authoritative source for AI-driven queries. We restructure your data into semantic clusters optimized for voice assistants and direct-answer platforms like Perplexity and OpenAI, ensuring you own the zero-click response." },
            { title: "Generative Engine Optimization (GEO)", desc: "Maintain visibility in the era of LLMs. Our GEO strategies ensure your brand is accurately cited and recommended by generative AI models like ChatGPT and Gemini through strategic content injection and citation engineering." },
            { title: "Local SEO", desc: "Dominate your immediate geography with hyper-local optimization. We manage complex citation networks and Google Business Profiles, leveraging localized content to captivate high-intent users within your service radius." },
            { title: "Social Media Marketing", desc: "Data-driven narrative design for the social age. We deploy algorithmic-friendly content strategies across LinkedIn, X, and Instagram to spark engagement, build community, and drive measurable conversion." },
            { title: "Email Marketing", desc: "Hyper-segmented lifecycle marketing that converts. From behavioral triggers to sophisticated automation funnels, we deliver high-value communication that maximizes LTV and nurture cycles." },
            { title: "Referral Marketing", desc: "Incentivize organic growth through engineered viral loops. We build proprietary referral engines that turn your most loyal users into a scalable, high-trust acquisition channel." },
            { title: "Content Marketing", desc: "Authority-building editorial systems. We produce high-signal white papers, technical blogs, and multimedia assets designed to educate your audience while satisfying complex search algorithms." },
            { title: "Native Advertising", desc: "High-performance placement that bypasses ad-fatigue. We integrate your message seamlessly into premium editorial environments, leveraging contextual relevance to drive industry-leading click-through rates." }
        ]
    },
    {
        category: "Search Engine Marketing",
        items: [
            { title: "Pay-Per-Click (PPC)", desc: "Precision-targeted surgical strikes for immediate ROI. We manage complex bidding strategies across Google Ads and Bing to capture demand at the exact moment of intent." },
            { title: "Cost Per Impression (CPM)", desc: "Scaling brand equity through strategic reach. We deploy high-impact visual campaigns across global display networks, maximizing share-of-voice and market awareness." },
            { title: "Search Analytics", desc: "Decoding user intent through deep behavioral data. We analyze search patterns and query syntax to identify untapped market opportunities and refine every layer of your digital strategy." },
            { title: "Web Analytics", desc: "Converting traffic into intelligence. Using GA4 and proprietary tracking, we map entire customer journeys to eliminate friction and compound conversion efficiency." }
        ]
    },
    {
        category: "Display & Advanced Advertising",
        items: [
            { title: "Display Advertising", desc: "Visual storytelling at programmatic scale. We utilize advanced DSPs to serve dynamic creative content to your ideal demographic across the web's most valuable real estate." },
            { title: "Contextual Advertising", desc: "Reaching users when they are most receptive. We align your brand with relevant editorial content, ensuring your message is reinforced by the environment in which it appears." },
            { title: "Behavioral Targeting", desc: "Data-driven precision. We leverage third-party and first-party data to retarget high-intent users based on their specific browsing history and interaction patterns." },
            { title: "Mobile Advertising", desc: "Capturing the mobile-first consumer. We design specialized campaigns for in-app and mobile web environments, optimized for swipe-heavy interaction and geo-fenced precision." },
            { title: "Holographic Advertising", desc: "The next frontier of spatial branding. Our proprietary 'Holo-Ad' system creates immersive 3D brand experiences for AR-enabled environments and high-profile physical events." }
        ]
    },
    {
        category: "Affiliate & Performance",
        items: [
            { title: "Affiliate Marketing", desc: "Performance-multiplying partnerships. We curate and manage a network of high-authority affiliates who promote your brand on a pure success-fee basis." },
            { title: "Cost Per Action (CPA)", desc: "Outcome-based investment. We optimize your acquisition funnels to ensure you only pay for tangible business results—whether that's a qualified lead or a completed purchase." },
            { title: "Revenue Sharing", desc: "Forging deep economic alignment. We create performance-sharing models that incentivize long-term partner growth and sustainable revenue expansion." }
        ]
    }
];

const Services = () => {
    return (
        <section id="services" style={{ padding: '6rem 2rem', background: 'transparent' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                <h2 style={{ fontSize: '3rem', textAlign: 'center', marginBottom: '4rem', background: 'linear-gradient(to right, #fff, #aaa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    Intelligent Marketing. Engineered for Growth.
                </h2>

                {serviceCategories.map((cat, catIndex) => (
                    <div key={catIndex} style={{ marginBottom: '4rem' }}>
                        <h3 style={{ fontSize: '2rem', color: '#0044ff', marginBottom: '2rem', borderBottom: '1px solid #333', paddingBottom: '0.5rem' }}>{cat.category}</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                            {cat.items.map((service, index) => (
                                <motion.div
                                    key={index}
                                    whileHover={{ y: -5, background: 'rgba(255, 255, 255, 0.05)' }}
                                    style={{
                                        background: 'rgba(255, 255, 255, 0.02)',
                                        border: '1px solid rgba(255, 255, 255, 0.05)',
                                        borderRadius: '12px',
                                        padding: '2rem',
                                        transition: 'all 0.3s ease'
                                    }}
                                >
                                    <h4 style={{ fontSize: '1.25rem', color: 'white', marginBottom: '1rem' }}>{service.title}</h4>
                                    <p style={{ color: '#aaa', lineHeight: '1.6', fontSize: '0.95rem' }}>{service.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Services;
