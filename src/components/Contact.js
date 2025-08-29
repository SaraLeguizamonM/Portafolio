import React from 'react';
import heart from '../assets/heart.jpg'

const Contact = () => {

    

    return (
        <section id="contact" className="py-20 px-8">
            <div className="max-w-6xl mx-auto">
                <h2 className="section-title">
                    <i className="fas fa-satellite-dish"></i> Conectemos! ...
                </h2>
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="glass-effect p-8">
                        <h3 className="text-3xl font-bold mb-6 soft-neon">¡Iniciemos una Colaboración Épica!</h3>
                        <p className="text-lg mb-6" style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
                            Estoy siempre abierta a nuevos desafíos, proyectos innovadores y
                            oportunidades de crear el futuro juntos. 
                        </p>
                        <div className="space-y-4">
                            <div className="flex items-center p-3 rounded-lg bg-gradient-to-r from-pink-500/10 to-purple-500/10">
                                <i className="fas fa-envelope mr-4 text-2xl" style={{ color: 'var(--primary-pink)' }}></i>
                                <span style={{ color: 'var(--text-light)' }}>saraleguizamon1234@gmail.com</span>
                            </div>
                            <div className="flex items-center p-3 rounded-lg bg-gradient-to-r from-pink-500/10 to-purple-500/10">
                                <i className="fas fa-phone mr-4 text-2xl" style={{ color: 'var(--primary-pink)' }}></i>
                                <span style={{ color: 'var(--text-light)' }}>+57 3135268553</span>
                            </div>
                            <div className="flex items-center p-3 rounded-lg bg-gradient-to-r from-pink-500/10 to-purple-500/10">
                                <i className="fas fa-map-marker-alt mr-4 text-2xl" style={{ color: 'var(--primary-pink)' }}></i>
                                <span style={{ color: 'var(--text-light)' }}>Medellin, CO • ♡</span>
                            </div>
                        </div>
                        <div className="social-links mt-8">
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
                    </div>
                    <div className="glass-effect p-8 flex items-center justify-center">
                        <img src={heart} alt="Imagen Decorativa" className="rounded-lg shadow-lg" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;