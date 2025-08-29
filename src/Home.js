import React from 'react';
import './Home.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import CareerProgress from './components/CareerProgress';
import Projects from './components/Projects';

import Experience from './components/Experience';
import Education from './components/Education';
import Achievements from './components/Achievements';
import Hobbies from './components/Hobbies';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackgroundEffects from './components/BackgroundEffects';
import usePageAnimations from './hooks/usePageAnimations';

const Home = () => {
    usePageAnimations();

    return (
        <>
            <div className="holographic-cursor" id="cursor"></div>
            <div className="particles-container" id="particles"></div>
            <BackgroundEffects />
            <Navbar />
            <main>
                <Hero />
                <div className="section-divider"></div>
                <About />
                <div className="section-divider"></div>
                <Skills />
                <div className="section-divider"></div>
                <CareerProgress />
                <div className="section-divider"></div>
                <Projects />
                
                <div className="section-divider"></div>
                <Experience />
                <div className="section-divider"></div>
                <Education />
                <div className="section-divider"></div>
                <Achievements />
                <div className="section-divider"></div>
                <Hobbies />
                <div className="section-divider"></div>
                <Contact />
            </main>
            <Footer />
        </>
    );
};

export default Home;
