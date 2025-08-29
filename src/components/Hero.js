import React from 'react';
import me from '../assets/me.jpg';

const Hero = () => {
    return (
        <section id="hero" className="hero-section">
            <div className="hero-content">
                <div className="profile-container">
                    <div className="profile-glow"></div>
                    <div className="profile-halo"></div>
                    <img src={me}
                         alt="Sara Nicolle Leguizamón Moreno" className="profile-image" />
                </div>
                <h1 className="text-6xl font-bold soft-neon mb-6" style={{ fontFamily: "'Orbitron', monospace" }}>
                    Sara Nicolle Leguizamón Moreno
                </h1>
                <h2 className="text-4xl mb-8" style={{ color: 'var(--primary-pink)', fontWeight: 600 }}>
                    Programadora & Analista de Datos
                </h2>
                <p className="text-xl mb-10 max-w-2xl mx-auto" style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
                    Explorando alternativas creativas al momento de desarollo.
                    Especialista en desarrollo web, análisis de datos avanzado y visualizaciones esteticas e interactivas.
                </p>
                <div className="social-links">
                    <a href="https://github.com/SaraLeguizamonM" className="social-link" target="_blank" rel="noopener noreferrer">
                        <i className="fab fa-github"></i>
                    </a>
                    <a href="https://www.linkedin.com/in/sara-nicolle-leguizam%C3%B3n-moreno-136a96248/" className="social-link" target="_blank" rel="noopener noreferrer">
                        <i className="fab fa-linkedin"></i>
                    </a>
                    <a href="https://x.com/apr1lxdays" className="social-link" target="_blank" rel="noopener noreferrer">
                        <i className="fab fa-twitter"></i>
                    </a>
                </div>
                <button className="y2k-button" onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}>
                    <i className="fas fa-rocket"></i> Explorar sobre mi
                </button>
            </div>
        </section>
    );
};

export default Hero;
