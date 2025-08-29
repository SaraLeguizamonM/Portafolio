import { useEffect } from 'react';

const usePageAnimations = () => {
    useEffect(() => {
        // Smooth scrolling
        const handleSmoothScroll = (e) => {
            e.preventDefault();
            const targetId = e.currentTarget.getAttribute('href');
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        };

        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', handleSmoothScroll);
        });

        // Progress bar animation on scroll
        const observerOptions = { threshold: 0.3, rootMargin: '0px 0px -100px 0px' };
        const progressObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const progressBars = entry.target.querySelectorAll('.progress-fill');
                    progressBars.forEach(bar => {
                        const width = bar.style.width;
                        bar.style.width = '0%';
                        setTimeout(() => { bar.style.width = width; }, 300);
                    });
                }
            });
        }, observerOptions);

        document.querySelectorAll('.carousel-item').forEach(item => {
            progressObserver.observe(item);
        });

        return () => {
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.removeEventListener('click', handleSmoothScroll);
            });
            progressObserver.disconnect();
        };
    }, []);
};

export default usePageAnimations;
