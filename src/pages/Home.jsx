import React, { Suspense, useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import Spline from '@splinetool/react-spline';
import OverlayStars from '../components/OverlayStars';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate();
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
    const [protocolState, setProtocolState] = useState('idle'); // 'idle', 'scrolling', 'completed'

    // Auto-initiate when scrolled into view
    useEffect(() => {
        if (isInView && protocolState === 'idle') {
            setProtocolState('scrolling');
        }
    }, [isInView, protocolState]);

    return (
        <div style={{ background: 'transparent' }}>
            {/* ── Hero Section ── */}
            <section style={{
                height: '100vh',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'transparent'
            }}>
                {/* QUANTUM SPARK — neon sign style, sits BEHIND the robot (zIndex: 0) */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 2 }}
                    style={{
                        position: 'absolute',
                        top: 0, left: 0, right: 0, bottom: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 0,
                        pointerEvents: 'none'
                    }}
                >
                    <h1 style={{
                        fontSize: 'clamp(4rem, 15vw, 10rem)',
                        fontWeight: '950',
                        lineHeight: '0.9',
                        textAlign: 'center',
                        margin: 0,
                        color: 'rgba(255, 255, 255, 0.03)',
                        textShadow: `
                            0 0 10px rgba(0, 68, 255, 0.8),
                            0 0 20px rgba(0, 68, 255, 0.6),
                            0 0 40px rgba(0, 68, 255, 0.4),
                            0 0 80px rgba(255, 0, 255, 0.5),
                            0 0 120px rgba(255, 0, 255, 0.3)
                        `,
                        userSelect: 'none',
                        letterSpacing: '-0.02em'
                    }}>
                        QUANTUM<br />
                        <span style={{
                            background: 'linear-gradient(to right, rgba(0, 68, 255, 0.2), rgba(255, 0, 255, 0.2))',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent'
                        }}>SPARK</span>
                    </h1>
                </motion.div>

                {/* 3D Robot Layer — Nudged down deeper */}
                <div style={{
                    position: 'absolute',
                    top: '70px',
                    left: 0,
                    width: '100%',
                    height: '100%',
                    zIndex: 1
                }}>
                    <Suspense fallback={
                        <div style={{ color: 'white', display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
                            Loading Neural Interface...
                        </div>
                    }>
                        <Spline scene="https://prod.spline.design/NC2xYduS4vJJk6OK/scene.splinecode" />
                    </Suspense>
                </div>

                {/* Vignette — blends robot edges into space */}
                <div style={{
                    position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                    background: 'radial-gradient(ellipse at center, transparent 35%, #00000a 90%)',
                    zIndex: 2, pointerEvents: 'none'
                }} />

                {/* Stars overlay */}
                <OverlayStars />

                {/* Tagline — Centered, right below chest level, with NEON ACCENT */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 1 }}
                    style={{
                        position: 'absolute',
                        bottom: '38vh',
                        left: 0, right: 0,
                        zIndex: 3,
                        textAlign: 'center',
                        pointerEvents: 'none',
                        padding: '0 2rem'
                    }}
                >
                    <p style={{
                        fontSize: 'clamp(1rem, 2.2vw, 1.6rem)',
                        fontWeight: '500',
                        color: 'white',
                        textShadow: `
                            0 0 12px rgba(0, 255, 255, 0.7),
                            0 0 25px rgba(255, 0, 255, 0.5),
                            0 2px 10px rgba(0,0,0,1)
                        `,
                        letterSpacing: '0.12em',
                        margin: '0 auto',
                        maxWidth: '900px',
                        textTransform: 'uppercase'
                    }}>
                        Architecting the future of Agentic Engine Optimization.
                    </p>
                </motion.div>
            </section>

            {/* ── Credits / Spark Protocol Section ── */}
            <section
                ref={sectionRef}
                style={{
                    minHeight: '800px',
                    overflow: 'hidden',
                    position: 'relative',
                    background: 'transparent',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '10vh 0',
                    marginTop: '-5vh'
                }}
            >
                {/* Visual Fades */}
                <div style={{
                    position: 'absolute', top: 0, left: 0, right: 0,
                    height: '30%',
                    background: 'linear-gradient(to bottom, #00000a 0%, transparent 100%)',
                    zIndex: 2, pointerEvents: 'none'
                }} />
                <div style={{
                    position: 'absolute', bottom: 0, left: 0, right: 0,
                    height: '20%',
                    background: 'linear-gradient(to top, #00000a 0%, transparent 100%)',
                    zIndex: 2, pointerEvents: 'none'
                }} />

                <AnimatePresence mode="wait">
                    {/* SCROLLING: The Cinematic Scroll Triggered by scroll position */}
                    {protocolState === 'scrolling' && (
                        <motion.div
                            key="scrolling"
                            initial={{ y: '100vh', opacity: 0, rotateX: 25, perspective: 800 }}
                            animate={{ y: '-150vh', opacity: [0, 1, 1, 0] }}
                            transition={{ duration: 15, ease: 'linear' }}
                            onAnimationComplete={() => setProtocolState('completed')}
                            style={{
                                textAlign: 'center',
                                maxWidth: '1200px',
                                padding: '0 5%',
                                width: '100%',
                                transformStyle: 'preserve-3d',
                                zIndex: 1
                            }}
                        >
                            <ProtocolContent navigate={navigate} />
                        </motion.div>
                    )}

                    {/* COMPLETED: Static Presentation - Stays Forever */}
                    {protocolState === 'completed' && (
                        <motion.div
                            key="completed"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1.5 }}
                            style={{
                                textAlign: 'center',
                                maxWidth: '1200px',
                                padding: '0 5%',
                                width: '100%',
                                zIndex: 3
                            }}
                        >
                            <ProtocolContent navigate={navigate} isStatic={true} />
                        </motion.div>
                    )}
                </AnimatePresence>
            </section>
        </div>
    );
};

const ProtocolContent = ({ navigate, isStatic = false }) => (
    <div style={{ transform: isStatic ? 'none' : 'none' }}>
        <h2 style={{
            fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
            fontWeight: '900',
            marginBottom: '2rem',
            background: 'linear-gradient(to bottom, #ffffff 0%, #aaaaff 70%, rgba(100,100,255,0.4) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            lineHeight: '1.1'
        }}>
            Your Competition is Already Using AI.<br />Are You?
        </h2>

        <p style={{
            fontSize: '1.6rem',
            color: 'rgba(200, 200, 255, 0.8)',
            lineHeight: '2.1',
            marginBottom: '4rem',
            fontWeight: '500'
        }}>
            At Quantum Spark Labs, we don't just market your brand —<br />
            we engineer its future.<br /><br />
            From next-generation AEO and in-game advertising<br />
            to autonomous robotics and AI training,<br />
            we give businesses of every size<br />
            the unfair advantage they need to dominate.
        </p>

        <div style={{
            display: 'flex',
            flexDirection: 'row',
            gap: '2rem',
            justifyContent: 'center',
            marginBottom: '5vh'
        }}>
            <button
                onClick={() => navigate('/services')}
                style={{
                    padding: '1.2rem 3rem', fontSize: '1.2rem', fontWeight: '800',
                    background: 'linear-gradient(45deg, #0044ff, #ff00ff)',
                    border: 'none', borderRadius: '50px', color: 'white', cursor: 'pointer',
                    boxShadow: '0 0 40px rgba(0,68,255,0.6)',
                    textTransform: 'uppercase', letterSpacing: '0.1em'
                }}
            >
                Explore Services
            </button>
            <button
                onClick={() => navigate('/contact')}
                style={{
                    padding: '1.2rem 3rem', fontSize: '1.2rem', fontWeight: '800',
                    background: 'transparent',
                    border: '2px solid rgba(255,255,255,0.4)',
                    borderRadius: '50px', color: 'white', cursor: 'pointer',
                    textTransform: 'uppercase', letterSpacing: '0.1em'
                }}
            >
                Get In Touch
            </button>
        </div>
    </div>
);

export default Home;
