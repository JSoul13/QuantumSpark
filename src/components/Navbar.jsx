import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
    const location = useLocation();

    // Helper to scroll to section if on home page
    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <nav className="navbar">
            <Link to="/" className="nav-logo" onClick={() => window.scrollTo(0, 0)}>Quantum Spark Labs</Link>
            <div className="nav-links">
                {location.pathname === '/' ? (
                    <>
                        <a className="nav-link" onClick={() => scrollToSection('holographic')}>Holo-Ads</a>
                    </>
                ) : (
                    <Link to="/" className="nav-link">Home</Link>
                )}

                <Link to="/services" className="nav-link" style={location.pathname === '/services' ? { color: '#00ffff' } : {}}>Services</Link>
                <Link to="/robotics" className="nav-link" style={location.pathname === '/robotics' ? { color: '#ff00ff' } : {}}>Robotics</Link>
                <Link to="/interactive" className="nav-link" style={location.pathname === '/interactive' ? { color: '#00ffff' } : {}}>Interactive</Link>
                <Link to="/contact" className="nav-link" style={location.pathname === '/contact' ? { color: '#ff00ff' } : {}}>Contact</Link>
                <button className="nav-button">Get Started</button>
            </div>
        </nav>
    );
};

export default Navbar;
