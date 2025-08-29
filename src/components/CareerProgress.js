import React, { useEffect, useRef } from 'react';

const CareerProgress = () => {
    const careerChartRef = useRef(null);

    useEffect(() => {
        const Chart = window.Chart;
        let careerChart;
        if (careerChartRef.current) {
            const careerCtx = careerChartRef.current.getContext('2d');
            careerChart = new Chart(careerCtx, {
                type: 'line',
                data: {
                    labels: ['2024', '2025'],
                    datasets: [{
                        label: 'Nivel de Responsabilidad',
                        data: [70, 80, 90, 95],
                        borderColor: '#ff6b9d',
                        backgroundColor: 'rgba(255, 107, 157, 0.1)',
                        tension: 0.4,
                        borderWidth: 4,
                        pointBackgroundColor: '#ff6b9d',
                        pointBorderColor: '#ffffff',
                        pointRadius: 8,
                        pointHoverRadius: 12,
                        fill: true
                    }, {
                        label: 'Expertise Técnica',
                        data: [80, 85, 92, 96],
                        borderColor: '#c44569',
                        backgroundColor: 'rgba(196, 69, 105, 0.1)',
                        tension: 0.4,
                        borderWidth: 4,
                        pointBackgroundColor: '#c44569',
                        pointBorderColor: '#ffffff',
                        pointRadius: 8,
                        pointHoverRadius: 12,
                        fill: true
                    }, {
                        label: 'Impacto en Proyectos',
                        data: [65, 75, 88, 93],
                        borderColor: '#8e44ad',
                        backgroundColor: 'rgba(142, 68, 173, 0.1)',
                        tension: 0.4,
                        borderWidth: 4,
                        pointBackgroundColor: '#8e44ad',
                        pointBorderColor: '#ffffff',
                        pointRadius: 8,
                        pointHoverRadius: 12,
                        fill: true
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { labels: { color: '#ffffff', font: { size: 14, weight: 'bold' } } } },
                    scales: {
                        x: { ticks: { color: '#ffffff', font: { size: 12, weight: '600' } }, grid: { color: '#333333' } },
                        y: { ticks: { color: '#ffffff', font: { size: 12, weight: '600' } }, grid: { color: '#333333' }, min: 0, max: 100 }
                    }
                }
            });
        }

        return () => {
            if (careerChart) careerChart.destroy();
        };
    }, []);

    return (
        <section id="career-progress" className="py-20 px-8">
            <div className="max-w-6xl mx-auto">
                <h2 className="section-title">
                    <i className="fas fa-rocket"></i> Evolución Profesional
                </h2>
                <p className="text-center text-xl mb-12" style={{ color: 'var(--text-muted)' }}>
                    Mi viaje a través del universo tecnológico - desde junior hasta líder de equipo
                </p>
                <div className="timeline-chart-container">
                    <canvas id="careerChart" ref={careerChartRef} style={{ height: '440px' }}></canvas>
                </div>
            </div>
        </section>
    );
};

export default CareerProgress;
