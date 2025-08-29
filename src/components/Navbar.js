import React from 'react';

const Navbar = () => {
    return (
        <nav className="nav-menu">
            <a href="#hero" className="nav-item"><i className="fas fa-home"></i> Inicio</a>
            <a href="#about" className="nav-item"><i className="fas fa-user"></i> Sobre Mí</a>
            <a href="#skills" className="nav-item"><i className="fas fa-code"></i> Habilidades</a>
            <a href="#career-progress" className="nav-item"><i className="fas fa-chart-line"></i> Progreso</a>
            <a href="#projects" className="nav-item"><i className="fas fa-laptop-code"></i> Proyectos</a>
            <a href="#github" className="nav-item"><i className="fab fa-github"></i> GitHub</a>
            <a href="#experience" className="nav-item"><i className="fas fa-briefcase"></i> Experiencia</a>
            <a href="#education" className="nav-item"><i className="fas fa-graduation-cap"></i> Educación</a>
            <a href="#contact" className="nav-item"><i className="fas fa-envelope"></i> Contacto</a>
        </nav>
    );
};

export default Navbar;
