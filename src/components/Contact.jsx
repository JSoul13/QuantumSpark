import React from 'react';

const Contact = () => {
    const containerStyle = {
        padding: '6rem 2rem',
        background: 'rgba(0, 0, 10, 0.7)',
        textAlign: 'center',
        borderTop: '1px solid rgba(255, 255, 255, 0.05)'
    };

    const formStyle = {
        maxWidth: '500px',
        margin: '3rem auto 0',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem'
    };

    const inputStyle = {
        padding: '1rem',
        background: 'rgba(255, 255, 255, 0.05)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: '8px',
        color: 'white',
        fontSize: '1rem',
        outline: 'none'
    };

    return (
        <section id="contact" style={containerStyle}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Initiate Protocol</h2>
            <p style={{ color: '#888' }}>Ready to upgrade your marketing stack? Transmit a signal.</p>

            <form style={formStyle} onSubmit={(e) => e.preventDefault()}>
                <input style={inputStyle} type="email" placeholder="Enter your frequency (email)" />
                <textarea style={{ ...inputStyle, minHeight: '150px' }} placeholder="Message parameters..." />
                <button style={{
                    padding: '1rem',
                    background: 'linear-gradient(90deg, #ff00ff, #0044ff)',
                    border: 'none',
                    borderRadius: '8px',
                    color: 'white',
                    fontWeight: 'bold',
                    fontSize: '1.1rem',
                    cursor: 'pointer'
                }}>
                    Transmit
                </button>
            </form>
        </section>
    );
};

export default Contact;
