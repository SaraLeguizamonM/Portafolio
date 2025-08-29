import React from 'react';

const About = () => {
    return (
        <section id="about" className="py-20 px-8">
            <div className="max-w-6xl mx-auto">
                <h2 className="section-title">
                    <i className="fas fa-user-astronaut"></i> Sobre Mí
                </h2>
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="glass-effect p-8">
                        <h3 className="text-2xl font-bold mb-6 soft-neon">Mi proceso</h3>
                        <p className="text-lg mb-4" style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
                            Soy una programadora con 2 años navegando y aprendiendo cosas nuevas,
                            especializándome en crear experiencias web inmersivas e innovar con el fin de desafiar mi creatividad.
                        </p>
                        <p className="text-lg mb-6" style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
                            Mi filosofía combina la creatividad, la técnica con la precisión en la estructuracion analítica,
                            para siempre buscar soluciones que trascienden lo ordinario y logrando guiar a los otros.
                        </p>
                        <div className="flex flex-wrap gap-3">
                            <span className="cert-badge">2 años experiencia</span>
                            <span className="cert-badge">5+ proyectos</span>
                            <span className="cert-badge">Data Scientist</span>
                        </div>
                    </div>
                    <div className="glass-effect p-8">
                        <h3 className="text-2xl font-bold mb-6 soft-neon">Mi Misión</h3>
                        <ul className="space-y-4">
                            <li className="flex items-center">
                                <i className="fas fa-chart-line mr-4 text-xl" style={{ color: 'var(--primary-pink)' }}></i>
                                <span style={{ color: 'var(--text-muted)' }}>Desafiarme constantemente</span>
                            </li>
                            <li className="flex items-center">
                                <i className="fas fa-code mr-4 text-xl" style={{ color: 'var(--primary-pink)' }}></i>
                                <span style={{ color: 'var(--text-muted)' }}>Escribir código elegante y eficiente</span>
                            </li>
                            <li className="flex items-center">
                                <i className="fas fa-brain mr-4 text-xl" style={{ color: 'var(--primary-pink)' }}></i>
                                <span style={{ color: 'var(--text-muted)' }}>Resolver enigmas computacionales complejos</span>
                            </li>
                            <li className="flex items-center">
                                <i className="fas fa-users mr-4 text-xl" style={{ color: 'var(--primary-pink)' }}></i>
                                <span style={{ color: 'var(--text-muted)' }}>Liderar equipos hacia la innovación</span>
                            </li>
                            <li className="flex items-center">
                                <i className="fas fa-rocket mr-4 text-xl" style={{ color: 'var(--primary-pink)' }}></i>
                                <span style={{ color: 'var(--text-muted)' }}>Impulsar la transformación digital mediante la creatividad</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
