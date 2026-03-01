import React from 'react';
import { motion } from 'framer-motion';

const Robotics = () => {
    return (
        <section id="robotics" style={{ padding: '6rem 2rem', background: 'transparent' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', alignItems: 'center', gap: '4rem', flexWrap: 'wrap-reverse' }}>

                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    style={{ flex: '1 1 500px' }}
                >
                    <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem', background: 'linear-gradient(to right, #ff00ff, #0044ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        Autonomous Robotics Division
                    </h2>
                    <p style={{ fontSize: '1.2rem', color: '#ccc', lineHeight: '1.6', marginBottom: '2rem' }}>
                        Pioneering the next generation of private robotics systems. Our "Spark Series" platforms integrate advanced Agentic Engine Optimization (AEO) to enable true autonomous decision-making in complex environments. Whether for industrial scale or private research, our machines are designed to adapt, learn, and excel.
                    </p>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                        <div>
                            <h3 style={{ color: 'white', marginBottom: '0.5rem' }}>Security & Defense</h3>
                            <p style={{ color: '#888' }}>Hyper-reactive patrol and surveillance units with real-time threat detection and neural-link communication.</p>
                        </div>
                        <div>
                            <h3 style={{ color: 'white', marginBottom: '0.5rem' }}>Swarm Logistics</h3>
                            <p style={{ color: '#888' }}>Self-organizing warehouse and transport fleets managed by decentralized swarm intelligence for 99.9% uptime.</p>
                        </div>
                        <div>
                            <h3 style={{ color: 'white', marginBottom: '0.5rem' }}>Research & Discovery</h3>
                            <p style={{ color: '#888' }}>Specialized units for extreme environments, equipped with modular sensor arrays and edge-computing cores.</p>
                        </div>
                        <div>
                            <h3 style={{ color: 'white', marginBottom: '0.5rem' }}>Human-Machine Interface</h3>
                            <p style={{ color: '#888' }}>Intuitive control systems utilizing biometric feedback and natural language processing for seamless collaboration.</p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    style={{ flex: '1 1 500px' }}
                >
                    <img
                        src="/assets/robotics.jpg"
                        alt="Robotics Lab"
                        style={{
                            width: '100%',
                            borderRadius: '20px',
                            boxShadow: '0 0 30px rgba(255, 0, 255, 0.2)',
                            border: '1px solid rgba(255, 255, 255, 0.1)'
                        }}
                    />
                </motion.div>

            </div>
        </section>
    );
};

export default Robotics;
