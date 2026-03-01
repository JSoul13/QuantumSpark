import React from 'react';
import { motion } from 'framer-motion';
import Services from '../components/Services';

const comingSoonServices = [
    {
        title: "AI Training for Business",
        subtitle: "All Sizes Welcome",
        icon: "🤖",
        color: "#0044ff",
        items: [
            { name: "Custom AI Workshops", desc: "Hands-on sessions tailored to your team's workflow, tools, and industry — from SMBs to enterprise." },
            { name: "Team AI Upskilling", desc: "Structured training programs to bring your entire team up to speed on AI tools, prompting, and automation." },
            { name: "Process Automation Consulting", desc: "We audit your operations and identify exactly where AI can save you time, money, and headcount." },
            { name: "AI Strategy Roadmap", desc: "One-on-one consulting to build a custom AI adoption plan aligned with your business goals." },
        ]
    }
];

const ServicesPage = () => {
    return (
        <div style={{ paddingTop: '100px', background: 'transparent', minHeight: '100vh', color: 'white' }}>

            {/* Page Header */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                style={{ textAlign: 'center', padding: '2rem 2rem 4rem' }}
            >
                <h1 style={{
                    fontSize: 'clamp(2.5rem, 7vw, 5rem)',
                    fontWeight: '900',
                    background: 'linear-gradient(to right, #fff, #aaaaff)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    marginBottom: '1rem'
                }}>
                    Our Services
                </h1>
                <p style={{ color: '#aaa', fontSize: '1.3rem', maxWidth: '700px', margin: '0 auto' }}>
                    Full-spectrum digital intelligence — from AI-powered marketing to autonomous robotics and business AI training.
                </p>
            </motion.div>

            {/* Existing Marketing Services */}
            <Services />

            {/* AI Training Section */}
            <section style={{ padding: '6rem 2rem', background: 'transparent' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        style={{ textAlign: 'center', marginBottom: '4rem' }}
                    >
                        <span style={{ fontSize: '3rem' }}>🤖</span>
                        <h2 style={{
                            fontSize: '2.8rem',
                            fontWeight: '800',
                            marginTop: '1rem',
                            background: 'linear-gradient(to right, #00ffff, #0044ff)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent'
                        }}>
                            AI Training for Business
                        </h2>
                        <p style={{ color: '#aaa', fontSize: '1.2rem', maxWidth: '700px', margin: '1rem auto 0' }}>
                            Whether you're a solo entrepreneur or a 500-person company, we'll show you how to use AI to work smarter, faster, and leaner — without the fluff.
                        </p>
                    </motion.div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: '2rem' }}>
                        {[
                            { name: "Custom AI Workshops", desc: "Hands-on sessions tailored to your team's workflow, tools, and industry — from SMBs to enterprise.", icon: "🎯" },
                            { name: "Team AI Upskilling", desc: "Structured programs to bring your entire team up to speed on AI tools, prompting, and automation.", icon: "📈" },
                            { name: "Process Automation Consulting", desc: "We audit your operations and identify exactly where AI can save you time, money, and headcount.", icon: "⚙️" },
                            { name: "AI Strategy Roadmap", desc: "Custom AI adoption plan aligned with your business goals, budget, and timeline.", icon: "🗺️" },
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                viewport={{ once: true }}
                                whileHover={{ y: -6, background: 'rgba(0, 68, 255, 0.1)' }}
                                style={{
                                    background: 'rgba(0, 68, 255, 0.05)',
                                    border: '1px solid rgba(0, 68, 255, 0.2)',
                                    borderRadius: '16px',
                                    padding: '2rem',
                                    transition: 'all 0.3s ease'
                                }}
                            >
                                <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{item.icon}</div>
                                <h4 style={{ fontSize: '1.2rem', color: '#00ffff', marginBottom: '0.75rem' }}>{item.name}</h4>
                                <p style={{ color: '#aaa', lineHeight: '1.6', fontSize: '0.95rem' }}>{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Free Courses — Coming Soon */}
            <section style={{ padding: '6rem 2rem', background: 'transparent' }}>
                <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.7 }}
                        viewport={{ once: true }}
                        style={{
                            padding: '4rem',
                            borderRadius: '24px',
                            border: '1px solid rgba(255, 0, 255, 0.3)',
                            background: 'rgba(255, 0, 255, 0.04)',
                            position: 'relative',
                            overflow: 'hidden'
                        }}
                    >
                        {/* Glow */}
                        <div style={{
                            position: 'absolute', top: '-50%', left: '50%', transform: 'translateX(-50%)',
                            width: '400px', height: '400px',
                            background: 'radial-gradient(circle, rgba(255,0,255,0.08) 0%, transparent 70%)',
                            pointerEvents: 'none'
                        }} />

                        <span style={{ fontSize: '3.5rem', display: 'block', marginBottom: '1rem' }}>🎓</span>
                        <div style={{
                            display: 'inline-block',
                            padding: '0.3rem 1rem',
                            borderRadius: '50px',
                            background: 'rgba(255,0,255,0.15)',
                            border: '1px solid rgba(255,0,255,0.4)',
                            color: '#ff00ff',
                            fontSize: '0.85rem',
                            fontWeight: '700',
                            letterSpacing: '0.1em',
                            marginBottom: '1.5rem'
                        }}>COMING SOON</div>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '1rem' }}>
                            Free AI Courses
                        </h2>
                        <p style={{ color: '#aaa', fontSize: '1.2rem', lineHeight: '1.7', maxWidth: '600px', margin: '0 auto 2rem' }}>
                            We believe AI education should be accessible to everyone. Our free course library — launching soon — will cover everything from AI basics to advanced agentic workflows.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem', maxWidth: '440px', margin: '0 auto' }}>
                            <input
                                type="email"
                                placeholder="Get notified when we launch"
                                style={{
                                    flex: 1,
                                    padding: '0.9rem 1.2rem',
                                    background: 'rgba(255,255,255,0.05)',
                                    border: '1px solid rgba(255,255,255,0.15)',
                                    borderRadius: '10px',
                                    color: 'white',
                                    fontSize: '1rem',
                                    outline: 'none'
                                }}
                            />
                            <button style={{
                                padding: '0.9rem 1.5rem',
                                background: 'linear-gradient(45deg, #ff00ff, #0044ff)',
                                border: 'none',
                                borderRadius: '10px',
                                color: 'white',
                                fontWeight: '700',
                                fontSize: '1rem',
                                cursor: 'pointer',
                                whiteSpace: 'nowrap'
                            }}>
                                Notify Me
                            </button>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default ServicesPage;
