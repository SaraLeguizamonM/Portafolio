import React, { useEffect, useRef, useState } from 'react';

const Skills = () => {
    const [currentSkillSlide, setCurrentSkillSlide] = useState(0);
    const skillsCarouselRef = useRef(null);
    const skillsChartRef = useRef(null);

    useEffect(() => {
        const Chart = window.Chart;
        const skillSlides = 3;

        const moveCarousel = (slideIndex) => {
            setCurrentSkillSlide(slideIndex);
            if (skillsCarouselRef.current) {
                skillsCarouselRef.current.style.transform = `translateX(-${slideIndex * 100}%)`;
            }
            
            const dots = document.querySelectorAll('#skills .w-3');
            dots.forEach((dot, index) => {
                if (index === slideIndex) {
                    dot.classList.remove('bg-pink-300');
                    dot.classList.add('bg-pink-500');
                } else {
                    dot.classList.remove('bg-pink-500');
                    dot.classList.add('bg-pink-300');
                }
            });
        };

        const carouselInterval = setInterval(() => {
            setCurrentSkillSlide(prevSlide => {
                const nextSlide = (prevSlide + 1) % skillSlides;
                moveCarousel(nextSlide);
                return nextSlide;
            });
        }, 8000);

        let skillsChart;
        if (skillsChartRef.current) {
            const skillsCtx = skillsChartRef.current.getContext('2d');
            skillsChart = new Chart(skillsCtx, {
                type: 'radar',
                data: {
                    labels: ['Python', 'JavaScript', 'Data Science', 'Machine Learning', 'Web Development', 'Cloud & DevOps'],
                    datasets: [{
                        label: 'Nivel de Expertise',
                        data: [95, 90, 93, 92, 88, 85],
                        fill: true,
                        backgroundColor: 'rgba(255, 107, 157, 0.2)',
                        borderColor: '#ff6b9d',
                        pointBackgroundColor: '#c44569',
                        pointBorderColor: '#ffffff',
                        pointHoverBackgroundColor: '#ffffff',
                        pointHoverBorderColor: '#ff6b9d',
                        borderWidth: 3,
                        pointRadius: 6
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            labels: {
                                color: '#ffffff',
                                font: {
                                    size: 14,
                                    weight: 'bold'
                                }
                            }
                        }
                    },
                    scales: {
                        r: {
                            angleLines: { color: '#444444' },
                            grid: { color: '#333333' },
                            pointLabels: { color: '#ffffff', font: { size: 14, weight: '600' } },
                            ticks: { color: '#ffffff', backdropColor: 'rgba(0, 0, 0, 0.5)', font: { size: 12 } },
                            min: 0,
                            max: 100
                        }
                    }
                }
            });
        }

        return () => {
            clearInterval(carouselInterval);
            if (skillsChart) skillsChart.destroy();
        };
    }, []);

    const moveCarousel = (slideIndex) => {
        setCurrentSkillSlide(slideIndex);
        if (skillsCarouselRef.current) {
            skillsCarouselRef.current.style.transform = `translateX(-${slideIndex * 100}%)`;
        }
        const dots = document.querySelectorAll('#skills .w-3');
        dots.forEach((dot, index) => {
            const action = index === slideIndex ? 'add' : 'remove';
            dot.classList[action]('bg-pink-500');
            dot.classList[index === slideIndex ? 'remove' : 'add']('bg-pink-300');
        });
    };

    return (
        <section id="skills" className="py-20 px-8">
            <div className="max-w-6xl mx-auto">
                <h2 className="section-title">
                    <i className="fas fa-brain"></i> Habilidades
                </h2>
                
                <div className="carousel-container mb-12">
                    <div id="skillsCarousel" ref={skillsCarouselRef} className="carousel-track">
                        <div className="carousel-item">
                            <h3 className="text-3xl font-bold mb-8 text-center soft-neon">
                                <i className="fas fa-code"></i> Lenguajes de Programación
                            </h3>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="enhanced-card">
                                    <h4 className="text-xl font-bold mb-4" style={{ color: 'var(--primary-pink)' }}>Python</h4>
                                    <div className="progress-container mb-3">
                                        <div className="progress-fill" style={{ width: '95%' }}></div>
                                    </div>
                                    <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Django, Flask, Pandas, NumPy</p>
                                </div>
                                <div className="enhanced-card">
                                    <h4 className="text-xl font-bold mb-4" style={{ color: 'var(--primary-pink)' }}>JavaScript</h4>
                                    <div className="progress-container mb-3">
                                        <div className="progress-fill" style={{ width: '90%' }}></div>
                                    </div>
                                    <p className="text-sm" style={{ color: 'var(--text-muted)' }}>React, Vue.js, Node.js, TypeScript</p>
                                </div>
                                <div className="enhanced-card">
                                    <h4 className="text-xl font-bold mb-4" style={{ color: 'var(--primary-pink)' }}>SQL</h4>
                                    <div className="progress-container mb-3">
                                        <div className="progress-fill" style={{ width: '88%' }}></div>
                                    </div>
                                    <p className="text-sm" style={{ color: 'var(--text-muted)' }}>PostgreSQL, MySQL</p>
                                </div>
                                <div className="enhanced-card">
                                    <h4 className="text-xl font-bold mb-4" style={{ color: 'var(--primary-pink)' }}>Java</h4>
                                    <div className="progress-container mb-3">
                                        <div className="progress-fill" style={{ width: '85%' }}></div>
                                    </div>
                                    <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Spring Boot</p>
                                </div>
                            </div>
                        </div>
                        
                        <div className="carousel-item">
                            <h3 className="text-3xl font-bold mb-8 text-center soft-neon">
                                <i className="fas fa-chart-bar"></i> Ciencia de Datos & IA
                            </h3>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="enhanced-card">
                                    <h4 className="text-xl font-bold mb-4" style={{ color: 'var(--primary-pink)' }}>Machine Learning</h4>
                                    <div className="progress-container mb-3">
                                        <div className="progress-fill" style={{ width: '92%' }}></div>
                                    </div>
                                    <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Scikit-learn, TensorFlow, PyTorch, XGBoost</p>
                                </div>
                                <div className="enhanced-card">
                                    <h4 className="text-xl font-bold mb-4" style={{ color: 'var(--primary-pink)' }}>Data Visualization</h4>
                                    <div className="progress-container mb-3">
                                        <div className="progress-fill" style={{ width: '93%' }}></div>
                                    </div>
                                    <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Tableau, Power BI, Plotly, D3.js, Seaborn</p>
                                </div>
                                <div className="enhanced-card">
                                    <h4 className="text-xl font-bold mb-4" style={{ color: 'var(--primary-pink)' }}>Deep Learning</h4>
                                    <div className="progress-container mb-3">
                                        <div className="progress-fill" style={{ width: '87%' }}></div>
                                    </div>
                                    <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Neural Networks, CNN, RNN, Transformers</p>
                                </div>
                                <div className="enhanced-card">
                                    <h4 className="text-xl font-bold mb-4" style={{ color: 'var(--primary-pink)' }}>Big Data</h4>
                                    <div className="progress-container mb-3">
                                        <div className="progress-fill" style={{ width: '82%' }}></div>
                                    </div>
                                    <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Spark, Hadoop, Kafka, Elasticsearch, AWS</p>
                                </div>
                            </div>
                        </div>

                        <div className="carousel-item">
                            <h3 className="text-3xl font-bold mb-8 text-center soft-neon">
                                <i className="fas fa-tools"></i> DevOps & Cloud
                            </h3>
                            <div className="grid md:grid-cols-3 gap-6">
                                <div className="enhanced-card text-center">
                                    <i className="fab fa-git-alt text-4xl mb-4" style={{ color: 'var(--primary-pink)' }}></i>
                                    <h4 className="text-lg font-bold mb-2" style={{ color: '#ffffff' }}>Git & GitHub</h4>
                                    <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Version Control Master</p>
                                </div>
                                <div className="enhanced-card text-center">
                                    <i className="fab fa-docker text-4xl mb-4" style={{ color: 'var(--secondary-pink)' }}></i>
                                    <h4 className="text-lg font-bold mb-2" style={{ color: '#ffffff' }}>Docker & K8s</h4>
                                    <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Containerization Expert</p>
                                </div>
                                <div className="enhanced-card text-center">
                                    <i className="fab fa-aws text-4xl mb-4" style={{ color: 'var(--accent-purple)' }}></i>
                                    <h4 className="text-lg font-bold mb-2" style={{ color: '#ffffff' }}>AWS Cloud</h4>
                                    <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Certified Solutions Architect</p>
                                </div>
                                <div className="enhanced-card text-center">
                                    <i className="fas fa-database text-4xl mb-4" style={{ color: 'var(--primary-pink)' }}></i>
                                    <h4 className="text-lg font-bold mb-2" style={{ color: '#ffffff' }}>Databases</h4>
                                    <p className="text-sm" style={{ color: 'var(--text-muted)' }}>SQL & NoSQL Specialist</p>
                                </div>
                                <div className="enhanced-card text-center">
                                    <i className="fas fa-chart-line text-4xl mb-4" style={{ color: 'var(--secondary-pink)' }}></i>
                                    <h4 className="text-lg font-bold mb-2" style={{ color: '#ffffff' }}>Analytics</h4>
                                    <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Advanced Analytics Pro</p>
                                </div>
                                <div className="enhanced-card text-center">
                                    <i className="fas fa-mobile-alt text-4xl mb-4" style={{ color: 'var(--accent-purple)' }}></i>
                                    <h4 className="text-lg font-bold mb-2" style={{ color: '#ffffff' }}>Mobile Dev</h4>
                                    <p className="text-sm" style={{ color: 'var(--text-muted)' }}>React Native & Flutter</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-3">
                        <div className="w-3 h-3 rounded-full bg-pink-500 cursor-pointer transition-all hover:scale-125" onClick={() => moveCarousel(0)}></div>
                        <div className="w-3 h-3 rounded-full bg-pink-300 cursor-pointer transition-all hover:scale-125" onClick={() => moveCarousel(1)}></div>
                        <div className="w-3 h-3 rounded-full bg-pink-300 cursor-pointer transition-all hover:scale-125" onClick={() => moveCarousel(2)}></div>
                    </div>
                </div>

                <div className="chart-container">
                    <canvas id="skillsChart" ref={skillsChartRef}></canvas>
                </div>
            </div>
        </section>
    );
};

export default Skills;
