import React from 'react';

const Hobbies = () => {
    return (
        <section id="hobbies" className="py-20 px-8">
            <div className="max-w-6xl mx-auto">
                <h2 className="section-title">
                    <i className="fas fa-heart"></i> Hobbies 
                </h2>
                <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
                    <div className="enhanced-card text-center">
                        <i className="fas fa-camera text-4xl mb-4" style={{ color: 'var(--primary-pink)' }}></i>
                        <h3 className="text-lg font-bold mb-2" style={{ color: '#ffffff' }}>Diseño</h3>
                        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Decorar, planear, organizar, manualidades.</p>
                    </div>
                    <div className="enhanced-card text-center">
                        <i className="fas fa-gamepad text-4xl mb-4" style={{ color: 'var(--secondary-pink)' }}></i>
                        <h3 className="text-lg font-bold mb-2" style={{ color: '#ffffff' }}>Jugar</h3>
                        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Juegos en diferentes plataformas.</p>
                    </div>
                    <div className="enhanced-card text-center">
                        <i className="fas fa-book text-4xl mb-4" style={{ color: 'var(--accent-purple)' }}></i>
                        <h3 className="text-lg font-bold mb-2" style={{ color: '#ffffff' }}>Leer</h3>
                        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Filosofía, novelas y libros.</p>
                    </div>
                    <div className="enhanced-card text-center">
                        <i className="fas fa-music text-4xl mb-4" style={{ color: 'var(--secondary-pink)' }}></i>
                        <h3 className="text-lg font-bold mb-2" style={{ color: '#ffffff' }}>Musica</h3>
                        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Rock, punk, electronica, pop, metal.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hobbies;
