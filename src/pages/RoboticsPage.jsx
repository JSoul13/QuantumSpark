import React, { Suspense } from 'react';
import { motion } from 'framer-motion';
import Spline from '@splinetool/react-spline';
import Robotics from '../components/Robotics';
import OverlayStars from '../components/OverlayStars';

const RoboticsPage = () => {
    return (
        <div style={{ paddingTop: '80px', background: 'transparent', position: 'relative' }}>
            <section style={{ height: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', marginTop: '2rem' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
                    <Suspense fallback={<div style={{ color: 'white', display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>Loading Robotics Interface...</div>}>
                        <Spline scene="https://prod.spline.design/NC2xYduS4vJJk6OK/scene.splinecode" />
                    </Suspense>
                </div>
                {/* Vignette mask to blend Spline background into space */}
                <div style={{
                    position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                    background: 'radial-gradient(ellipse at center, transparent 30%, #00000a 80%)',
                    zIndex: 1,
                    pointerEvents: 'none'
                }} />
                {/* Stars overlay — only visible on dark areas via screen blend */}
                <OverlayStars />
                <div style={{ zIndex: 3, textAlign: 'center', pointerEvents: 'none' }}>
                    <h1 style={{ fontSize: '4rem', textShadow: '0 0 20px black' }}>Robotics Division</h1>
                </div>
            </section>

            <Robotics />

            <section style={{ padding: '6rem 2rem', maxWidth: '1200px', margin: '0 auto', color: '#ccc' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>
                    <div>
                        <h2 style={{ color: 'white', borderBottom: '2px solid #0044ff', paddingBottom: '1rem', marginBottom: '2rem' }}>Core Technologies</h2>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            <li style={{ marginBottom: '1.5rem' }}>
                                <strong style={{ color: '#ff00ff' }}>Neural Core X1:</strong> Proprietary edge-computing hardware for sub-millisecond decision making.
                            </li>
                            <li style={{ marginBottom: '1.5rem' }}>
                                <strong style={{ color: '#ff00ff' }}>Bio-Mimetic Actuators:</strong> High-precision movement using synthetic muscle fibers for human-like fluidity.
                            </li>
                            <li style={{ marginBottom: '1.5rem' }}>
                                <strong style={{ color: '#ff00ff' }}>Lidar-Vision Fusion:</strong> Multi-spectrum environmental awareness for operations in zero-visibility conditions.
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h2 style={{ color: 'white', borderBottom: '2px solid #ff00ff', paddingBottom: '1rem', marginBottom: '2rem' }}>Technical Specs (Spark-v4)</h2>
                        <table style={{ width: '100%', borderCollapse: 'collapse', color: '#888' }}>
                            <tbody>
                                <tr style={{ borderBottom: '1px solid #222' }}>
                                    <td style={{ padding: '0.8rem 0', color: 'white' }}>Processing Power</td>
                                    <td>400 TOPS at the edge</td>
                                </tr>
                                <tr style={{ borderBottom: '1px solid #222' }}>
                                    <td style={{ padding: '0.8rem 0', color: 'white' }}>Battery Life</td>
                                    <td>24 Hours (Continuous Ops)</td>
                                </tr>
                                <tr style={{ borderBottom: '1px solid #222' }}>
                                    <td style={{ padding: '0.8rem 0', color: 'white' }}>Max Payload</td>
                                    <td>120 kg</td>
                                </tr>
                                <tr style={{ borderBottom: '1px solid #222' }}>
                                    <td style={{ padding: '0.8rem 0', color: 'white' }}>Connectivity</td>
                                    <td>6G / Starlink Satellite Node</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            <section style={{ padding: '4rem 2rem', textAlign: 'center', background: 'rgba(10, 10, 21, 0.6)', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Ready to deploy the future?</h2>
                <p style={{ color: '#888', maxWidth: '800px', margin: '0 auto 3rem' }}>
                    Consult with our engineering team to integrate Quantum Spark robotics into your operations.
                    From standalone units to full-fleet swarms.
                </p>
                <button className="nav-button" style={{ padding: '1rem 3rem', fontSize: '1.2rem' }}>Request Demo</button>
            </section>
        </div>
    );
};

export default RoboticsPage;
