import React from 'react';

// <-- Edita esta lista para añadir o modificar tus proyectos
const projects = [
    {
        id: 1,
        icon: 'fas fa-chart-pie',
        name: 'Colegio Quipux',
        description: 'Un programa en el cual tendras diferentes opciones dependiendo el rol de acceso que tengas "Administrador, profesor y estudiante".',
        tags: ['JAVA'],
        codeUrl: 'https://github.com/DanielOliverosO/Quipux_ColegioQuipux.git',
        demoUrl: null, // No hay demo para este
        stars: 42
    },
    {
        id: 2,
        icon: 'fas fa-robot',
        name: 'Antioqueñidad',
        description: 'Sitio web informativo sobre la Antioqueñidad y de un lugar en especifico "La pintada"',
        tags: ['HTML', 'CSS'],
        codeUrl: 'https://github.com/SaraLeguizamonM/AntioquiaP.git',
        demoUrl: 'https://saraleguizamonm.github.io/AntioquiaP/',
        stars: 15
    },
    {
        id: 3,
        icon: 'fas fa-globe',
        name: 'Asistente virtual',
        description: 'Asistente que te ayudara a la hora de querer ver la hora, crear usuario etc',
        tags: ['JAVA'],
        codeUrl: 'https://github.com/DanielOliverosO/Quipux_AsistenteVirtual.git',
        demoUrl: null, // No hay demo para este
        stars: 30
    }
];

const Projects = () => {

    const starRepo = (repoUrl, event) => {
        const button = event.currentTarget;
        button.innerHTML = '<i class="fas fa-star"></i> ¡Starred!';
        button.style.background = 'linear-gradient(45deg, #28a745, #20c997)';
        window.open(repoUrl, '_blank');
    };

    return (
        <section id="projects" className="py-20 px-8">
            <div className="max-w-6xl mx-auto">
                <h2 className="section-title">
                    <i className="fas fa-rocket"></i> Proyectos 
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map(project => (
                        <div key={project.id} className="enhanced-card flex flex-col">
                            <div className="flex-grow">
                                <h3 className="text-xl font-bold mb-4 soft-neon">
                                    <i className={project.icon}></i> {project.name}
                                </h3>
                                <p className="mb-4" style={{ color: 'var(--text-muted)' }}>
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.tags.map(tag => <span key={tag} className="cert-badge">{tag}</span>)}
                                </div>
                            </div>
                            <div className="mt-auto">
                                <div className="flex gap-3 mb-4">
                                    {project.codeUrl && 
                                        <a href={project.codeUrl} className="y2k-button flex-1 text-center" target="_blank" rel="noopener noreferrer">
                                            <i className="fab fa-github"></i> Código
                                        </a>
                                    }
                                    {project.demoUrl && 
                                        <a href={project.demoUrl} className="y2k-button flex-1 text-center" target="_blank" rel="noopener noreferrer">
                                            <i className="fas fa-external-link-alt"></i> Demo
                                        </a>
                                    }
                                </div>
                                <div className="flex items-center justify-between glass-effect p-3 rounded-lg">
                                    <span style={{ color: 'var(--primary-pink)' }}><i className="fas fa-star"></i> {project.stars} estrellas</span>
                                    <button className="y2k-button text-sm" onClick={(e) => starRepo(project.codeUrl, e)} style={{padding: '8px 16px'}}>
                                        <i className="fas fa-star"></i> Star
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;