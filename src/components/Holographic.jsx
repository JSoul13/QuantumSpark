import React from 'react';
import { motion } from 'framer-motion';

const Holographic = () => {
    return (
        <section id="holographic" style={{ padding: '6rem 2rem', background: 'transparent', overflow: 'hidden' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', alignItems: 'center', gap: '4rem', flexWrap: 'wrap' }}>

                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    style={{ flex: '1 1 500px' }}
                >
                    <img
                        src="/assets/holographic.jpg"
                        alt="Holographic Performance"
                        style={{
                            width: '100%',
                            borderRadius: '20px',
                            boxShadow: '0 0 30px rgba(0, 68, 255, 0.3)',
                            border: '1px solid rgba(255, 255, 255, 0.1)'
                        }}
                    />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    style={{ flex: '1 1 500px' }}
                >
                    <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem', background: 'linear-gradient(to right, #0044ff, #ff00ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        Holographic Advertising
                    </h2>
                    <p style={{ fontSize: '1.2rem', color: '#ccc', lineHeight: '1.6', marginBottom: '2rem' }}>
                        Transcending screens with volumetric displays. Our holographic technology creates immersive brand experiences that stop traffic and engage audiences in physical space.
                    </p>
                    <ul style={{ listStyle: 'none', padding: 0, color: '#aaa', fontSize: '1.1rem' }}>
                        <li style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <span style={{ color: '#0044ff' }}>✦</span> 3D Volumetric Projection
                        </li>
                        <li style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <span style={{ color: '#0044ff' }}>✦</span> Interactive Spatial Audio
                        </li>
                        <li style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <span style={{ color: '#0044ff' }}>✦</span> Gestural Interface Control
                        </li>
                    </ul>
                </motion.div>

            </div>
        </section>
    );
};

export default Holographic;
