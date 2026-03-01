import React from 'react';
import Contact from '../components/Contact';
import { motion } from 'framer-motion';

const ContactPage = () => {
    return (
        <div style={{ paddingTop: '120px', background: 'transparent', minHeight: '100vh', color: 'white' }}>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                style={{ textAlign: 'center', marginBottom: '4rem' }}
            >
                <h1 style={{
                    fontSize: 'clamp(2.5rem, 7vw, 5rem)',
                    fontWeight: '900',
                    background: 'linear-gradient(to right, #0044ff, #ff00ff)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    marginBottom: '1rem'
                }}>
                    Initiate Contact
                </h1>
                <p style={{ color: '#aaa', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
                    Connect with our team to start your journey into the future of digital intelligence.
                </p>
            </motion.div>

            {/* Using the existing Contact component */}
            <Contact />

            <div style={{ textAlign: 'center', padding: '4rem 2rem', color: '#555' }}>
                <p>Transmission terminal: Alpha-Core Prime</p>
                <p>Secure link established</p>
            </div>
        </div>
    );
};

export default ContactPage;
