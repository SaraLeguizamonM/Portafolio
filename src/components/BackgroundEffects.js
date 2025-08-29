import { useEffect } from 'react';

const BackgroundEffects = () => {
    useEffect(() => {
        // Holographic Cursor
        const cursor = document.getElementById('cursor');
        let mouseX = 0, mouseY = 0;

        const handleMouseMove = (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        };
        document.addEventListener('mousemove', handleMouseMove);

        function updateCursor() {
            if (cursor) {
                cursor.style.left = mouseX + 'px';
                cursor.style.top = mouseY + 'px';
            }
            requestAnimationFrame(updateCursor);
        }
        updateCursor();

        // Floating Particles
        const particlesContainer = document.getElementById('particles');
        const particleInterval = setInterval(() => {
            if (!particlesContainer) return;
            const particle = document.createElement('div');
            particle.className = 'particle';
            const size = Math.random() * 4 + 2;
            particle.style.width = size + 'px';
            particle.style.height = size + 'px';
            particle.style.left = Math.random() * window.innerWidth + 'px';
            particle.style.animationDuration = (Math.random() * 4 + 6) + 's';
            particle.style.animationDelay = Math.random() * 2 + 's';
            
            particlesContainer.appendChild(particle);
            
            setTimeout(() => {
                particle.remove();
            }, 8000);
        }, 300);

        // Particle trail following mouse
        const handleParticleTrail = (e) => {
            if (Math.random() < 0.1) {
                const particle = document.createElement('div');
                particle.style.cssText = `
                    position: fixed;
                    left: ${e.clientX}px;
                    top: ${e.clientY}px;
                    width: 4px;
                    height: 4px;
                    background: radial-gradient(circle, #ff6b9d, transparent);
                    border-radius: 50%;
                    pointer-events: none;
                    z-index: 9998;
                    animation: fadeOut 0.8s ease-out forwards;
                `;
                document.body.appendChild(particle);
                setTimeout(() => { particle.remove(); }, 800);
            }
        };
        document.addEventListener('mousemove', handleParticleTrail);

        const style = document.createElement('style');
        style.textContent = `
            @keyframes fadeOut {
                0% { opacity: 1; transform: scale(1); }
                100% { opacity: 0; transform: scale(0.5); }
            }
        `;
        document.head.appendChild(style);

        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mousemove', handleParticleTrail);
            clearInterval(particleInterval);
            document.head.removeChild(style);
        };
    }, []);

    return null;
};

export default BackgroundEffects;
