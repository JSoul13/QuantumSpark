import React, { Suspense } from 'react';
import { useNavigate } from 'react-router-dom';
import Spline from '@splinetool/react-spline';
import Holographic from '../components/Holographic';

const Interactive = () => {
    const navigate = useNavigate();

    return (
        <div style={{
            paddingTop: '120px',
            background: 'transparent',
            minHeight: '100vh',
            color: 'white',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
        }}>
            <h1 style={{ marginBottom: '2rem', fontSize: '3rem' }}>Interactive Ad Experiences</h1>

            <div style={{ height: '500px', width: '100%', position: 'relative', marginBottom: '3rem' }}>
                <Suspense fallback={<div>Loading 3D Scene...</div>}>
                    <Spline scene="https://prod.spline.design/EMumYOzZ1N3CxeAg/scene.splinecode" />
                </Suspense>
            </div>

            <div style={{ maxWidth: '800px', padding: '0 2rem' }}>
                <p style={{
                    fontSize: '1.5rem',
                    lineHeight: '1.6',
                    marginBottom: '3rem',
                    color: '#ccc'
                }}>
                    Interactive advertising is marketing that hands the audience the steering wheel and lets them drive part of the journey.
                    <br /><br />
                    It is less megaphone, more multiplayer. 🎮📲
                </p>

                <button
                    onClick={() => navigate('/#contact')}
                    className="nav-button"
                    style={{
                        padding: '1rem 3rem',
                        fontSize: '1.2rem',
                        cursor: 'pointer',
                        background: 'linear-gradient(45deg, #00ffff, #ff00ff)',
                        border: 'none',
                        color: 'white',
                        borderRadius: '50px',
                        fontWeight: 'bold',
                        transition: 'transform 0.2s'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                    onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >
                    More Info
                </button>
            </div>

            {/* Holographic Advertising section — moved from Home */}
            <div style={{ width: '100%', marginTop: '6rem' }}>
                <Holographic />
            </div>
        </div>
    );
};

export default Interactive;
