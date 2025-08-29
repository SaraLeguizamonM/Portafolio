import React from 'react';

const Experience = () => {
    return (
        <section id="experience" className="py-20 px-8">
            <div className="max-w-6xl mx-auto">
                <h2 className="section-title">
                    <i className="fas fa-briefcase"></i> Trayectoria Profesional
                </h2>
                <div className="relative">
                    {/* Timeline Line */}
                    <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-pink-500 to-purple-600 transform -translate-x-1/2"></div>
                    
                    {/* Timeline Items */}
                    <div className="space-y-12">
                        <div className="relative flex items-center">
                            <div className="w-1/2 pr-8 text-right">
                                <div className="glass-effect p-6">
                                    <h3 className="text-xl font-bold mb-2 soft-neon">Senior Data Scientist & Team Lead</h3>
                                    <p className="text-lg mb-3" style={{ color: 'var(--primary-pink)' }}>TechCorp Solutions • 2025 - Presente</p>
                                    <ul className="text-sm space-y-1" style={{ color: 'var(--text-muted)' }}>
                                        <li>• Lidero equipo de 8 científicos de datos</li>
                                        <li>• Desarrollo arquitecturas de ML escalables</li>
                                        <li>• Implemento estrategias de IA empresarial</li>
                                        <li>• ROI del 300% en proyectos de automatización</li>
                                    </ul>
                                </div>
                            </div>
                            <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-pink-500 rounded-full border-4 border-white"></div>
                            <div className="w-1/2 pl-8"></div>
                        </div>

                        <div className="relative flex items-center">
                            <div className="w-1/2 pr-8"></div>
                            <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-pink-400 rounded-full border-4 border-white"></div>
                            <div className="w-1/2 pl-8">
                                <div className="glass-effect p-6">
                                    <h3 className="text-xl font-bold mb-2 soft-neon">Full Stack Developer & ML Engineer</h3>
                                    <p className="text-lg mb-3" style={{ color: 'var(--primary-pink)' }}>InnovateX Startup • 2025</p>
                                    <ul className="text-sm space-y-1" style={{ color: 'var(--text-muted)' }}>
                                        <li>• Arquitecto aplicaciones web escalables</li>
                                        <li>• Integré modelos ML en producción</li>
                                        <li>• Optimicé rendimiento en un 400%</li>
                                        <li>• Mentoría a 5+ desarrolladores junior</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="relative flex items-center">
                            <div className="w-1/2 pr-8 text-right">
                                <div className="glass-effect p-6">
                                    <h3 className="text-xl font-bold mb-2 soft-neon">Data Analyst & Visualization Specialist</h3>
                                    <p className="text-lg mb-3" style={{ color: 'var(--primary-pink)' }}>DataInsights Pro • 2024-2025</p>
                                    <ul className="text-sm space-y-1" style={{ color: 'var(--text-muted)' }}>
                                        <li>• Procesé datasets de 10M+ registros</li>
                                        <li>• Creé 50+ dashboards interactivos</li>
                                        <li>• Automaticé reportes críticos</li>
                                        <li>• Especialista en storytelling con datos</li>
                                    </ul>
                                </div>
                            </div>
                            <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-purple-500 rounded-full border-4 border-white"></div>
                            <div className="w-1/2 pl-8"></div>
                        </div>

                        <div className="relative flex items-center">
                            <div className="w-1/2 pr-8"></div>
                            <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-purple-400 rounded-full border-4 border-white"></div>
                            <div className="w-1/2 pl-8">
                                <div className="glass-effect p-6">
                                    <h3 className="text-xl font-bold mb-2 soft-neon">Junior Developer & Data Enthusiast</h3>
                                    <p className="text-lg mb-3" style={{ color: 'var(--primary-pink)' }}>WebDev Studio • 2024</p>
                                    <ul className="text-sm space-y-1" style={{ color: 'var(--text-muted)' }}>
                                        <li>• Desarrollé 30+ sitios web responsivos</li>
                                        <li>• Aprendí fundamentos de data science</li>
                                        <li>• Colaboré en metodologías ágiles</li>
                                        <li>• Inicié mi pasión por la programación</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
