import React from 'react';

const Achievements = () => {
    return (
        <section id="achievements" className="py-20 px-8">
            <div className="max-w-6xl mx-auto">
                <h2 className="section-title">
                    <i className="fas fa-trophy"></i> Logros & Reconocimientos
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="enhanced-card text-center">
                        <i className="fas fa-medal text-5xl mb-4" style={{ color: '#ffd700' }}></i>
                        <h3 className="text-lg font-bold mb-2 soft-neon">Innovation Award 2023</h3>
                        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Mejor proyecto de IA empresarial</p>
                    </div>
                    <div className="enhanced-card text-center">
                        <i className="fas fa-users text-5xl mb-4" style={{ color: 'var(--primary-pink)' }}></i>
                        <h3 className="text-lg font-bold mb-2 soft-neon">Team Leadership</h3>
                        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Liderazgo excepcional de equipos tech</p>
                    </div>
                    <div className="enhanced-card text-center">
                        <i className="fab fa-github text-5xl mb-4" style={{ color: 'var(--secondary-pink)' }}></i>
                        <h3 className="text-lg font-bold mb-2 soft-neon">Open Source Hero</h3>
                        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>100+ contribuciones GitHub</p>
                    </div>
                    <div className="enhanced-card text-center">
                        <i className="fas fa-microphone text-5xl mb-4" style={{ color: 'var(--accent-purple)' }}></i>
                        <h3 className="text-lg font-bold mb-2 soft-neon">Tech Speaker</h3>
                        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>15+ conferencias internacionales</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Achievements;
