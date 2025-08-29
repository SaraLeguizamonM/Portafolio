import React, { useEffect, useRef } from 'react';

const Education = () => {
    const learningChartRef = useRef(null);

    useEffect(() => {
        const Chart = window.Chart;
        let learningChart;
        if (learningChartRef.current) {
            const learningCtx = learningChartRef.current.getContext('2d');
            learningChart = new Chart(learningCtx, {
                type: 'bar',
                data: {
                    labels: ['2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024'],
                    datasets: [{
                        label: 'Certificaciones Obtenidas',
                        data: [2, 3, 4, 5, 8, 6, 7, 4],
                        backgroundColor: [
                            'rgba(255, 107, 157, 0.8)', 'rgba(196, 69, 105, 0.8)', 'rgba(142, 68, 173, 0.8)',
                            'rgba(255, 107, 157, 0.8)', 'rgba(196, 69, 105, 0.8)', 'rgba(142, 68, 173, 0.8)',
                            'rgba(255, 107, 157, 0.8)', 'rgba(196, 69, 105, 0.8)'
                        ],
                        borderColor: '#ff6b9d',
                        borderWidth: 2,
                        borderRadius: 8,
                        borderSkipped: false,
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { labels: { color: '#ffffff', font: { size: 14, weight: 'bold' } } } },
                    scales: {
                        x: { ticks: { color: '#ffffff', font: { size: 12, weight: '600' } }, grid: { color: '#333333' } },
                        y: { ticks: { color: '#ffffff', font: { size: 12, weight: '600' } }, grid: { color: '#333333' }, min: 0, max: 10 }
                    }
                }
            });
        }

        return () => {
            if (learningChart) learningChart.destroy();
        };
    }, []);

    return (
        <section id="education" className="py-20 px-8">
            <div className="max-w-6xl mx-auto">
                <h2 className="section-title">
                    <i className="fas fa-graduation-cap"></i> Formación & Certificaciones
                </h2>
                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="glass-effect p-8">
                        <h3 className="text-2xl font-bold mb-6 soft-neon">Educación Académica</h3>
                        <div className="space-y-6">
                            <div className="border-l-4 border-pink-500 pl-6">
                                <h4 className="text-xl font-bold" style={{ color: 'var(--primary-pink)' }}>Maestría en Ciencia de Datos</h4>
                                <p className="text-lg" style={{ color: 'var(--text-light)' }}>Universidad Tecnológica • 2019-2021</p>
                                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Especialización en Deep Learning y Big Data Analytics</p>
                                <div className="mt-3 flex flex-wrap gap-2">
                                    <span className="cert-badge">Summa Cum Laude</span>
                                    <span className="cert-badge">Tesis: ML en IoT</span>
                                </div>
                            </div>
                            <div className="border-l-4 border-purple-500 pl-6">
                                <h4 className="text-xl font-bold" style={{ color: 'var(--secondary-pink)' }}>Ingeniería en Sistemas Computacionales</h4>
                                <p className="text-lg" style={{ color: 'var(--text-light)' }}>Universidad EAFIT • 2015-2019</p>
                                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Magna Cum Laude - Promedio 9.6/10</p>
                                <div className="mt-3 flex flex-wrap gap-2">
                                    <span className="cert-badge">Mejor Graduada</span>
                                    <span className="cert-badge">Premio Excelencia</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="glass-effect p-8">
                        <h3 className="text-2xl font-bold mb-6 soft-neon">Certificaciones Profesionales</h3>
                        <div className="grid grid-cols-2 gap-3">
                            <span className="cert-badge">AWS Solutions Architect</span>
                            <span className="cert-badge">Google Cloud Professional</span>
                            <span className="cert-badge">Microsoft Azure AI</span>
                            <span className="cert-badge">Kubernetes Certified</span>
                            <span className="cert-badge">Scrum Master Pro</span>
                            <span className="cert-badge">React Advanced</span>
                            <span className="cert-badge">Python Expert</span>
                            <span className="cert-badge">Data Science Ethics</span>
                        </div>
                    </div>
                </div>

                <div className="chart-container">
                    <canvas id="learningChart" ref={learningChartRef}></canvas>
                </div>
            </div>
        </section>
    );
};

export default Education;
