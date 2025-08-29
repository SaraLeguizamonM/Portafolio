
import { Chart } from 'chart.js';

// Skills Radar Chart
const skillsCtx = document.getElementById('skillsChart').getContext('2d');
const skillsChart = new Chart(skillsCtx, {
  type: 'radar',
  data: {
    labels: [
      'Python',
      'JavaScript',
      'Data Science',
      'Machine Learning',
      'Web Development',
      'Cloud & DevOps',
    ],
    datasets: [
      {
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
        pointRadius: 6,
      },
    ],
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
            weight: 'bold',
          },
        },
      },
    },
    scales: {
      r: {
        angleLines: {
          color: '#444444',
        },
        grid: {
          color: '#333333',
        },
        pointLabels: {
          color: '#ffffff',
          font: {
            size: 14,
            weight: '600',
          },
        },
        ticks: {
          color: '#ffffff',
          backdropColor: 'rgba(0, 0, 0, 0.5)',
          font: {
            size: 12,
          },
        },
        min: 0,
        max: 100,
      },
    },
  },
});

// Career Progress Chart
const careerCtx = document.getElementById('careerChart').getContext('2d');
const careerChart = new Chart(careerCtx, {
  type: 'line',
  data: {
    labels: [
      '2017',
      '2018',
      '2019',
      '2020',
      '2021',
      '2022',
      '2023',
      '2024',
    ],
    datasets: [
      {
        label: 'Nivel de Responsabilidad',
        data: [20, 35, 45, 60, 70, 80, 90, 95],
        borderColor: '#ff6b9d',
        backgroundColor: 'rgba(255, 107, 157, 0.1)',
        tension: 0.4,
        borderWidth: 4,
        pointBackgroundColor: '#ff6b9d',
        pointBorderColor: '#ffffff',
        pointRadius: 8,
        pointHoverRadius: 12,
        fill: true,
      },
      {
        label: 'Expertise Técnica',
        data: [30, 45, 55, 70, 80, 85, 92, 96],
        borderColor: '#c44569',
        backgroundColor: 'rgba(196, 69, 105, 0.1)',
        tension: 0.4,
        borderWidth: 4,
        pointBackgroundColor: '#c44569',
        pointBorderColor: '#ffffff',
        pointRadius: 8,
        pointHoverRadius: 12,
        fill: true,
      },
      {
        label: 'Impacto en Proyectos',
        data: [15, 25, 40, 55, 65, 75, 88, 93],
        borderColor: '#8e44ad',
        backgroundColor: 'rgba(142, 68, 173, 0.1)',
        tension: 0.4,
        borderWidth: 4,
        pointBackgroundColor: '#8e44ad',
        pointBorderColor: '#ffffff',
        pointRadius: 8,
        pointHoverRadius: 12,
        fill: true,
      },
    ],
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
            weight: 'bold',
          },
        },
      },
    },
    scales: {
      x: {
        ticks: {
          color: '#ffffff',
          font: {
            size: 12,
            weight: '600',
          },
        },
        grid: {
          color: '#333333',
        },
      },
      y: {
        ticks: {
          color: '#ffffff',
          font: {
            size: 12,
            weight: '600',
          },
        },
        grid: {
          color: '#333333',
        },
        min: 0,
        max: 100,
      },
    },
  },
});

// Learning Journey Chart
const learningCtx = document.getElementById('learningChart').getContext('2d');
const learningChart = new Chart(learningCtx, {
  type: 'bar',
  data: {
    labels: [
      '2017',
      '2018',
      '2019',
      '2020',
      '2021',
      '2022',
      '2023',
      '2024',
    ],
    datasets: [
      {
        label: 'Certificaciones Obtenidas',
        data: [2, 3, 4, 5, 8, 6, 7, 4],
        backgroundColor: [
          'rgba(255, 107, 157, 0.8)',
          'rgba(196, 69, 105, 0.8)',
          'rgba(142, 68, 173, 0.8)',
          'rgba(255, 107, 157, 0.8)',
          'rgba(196, 69, 105, 0.8)',
          'rgba(142, 68, 173, 0.8)',
          'rgba(255, 107, 157, 0.8)',
          'rgba(196, 69, 105, 0.8)',
        ],
        borderColor: '#ff6b9d',
        borderWidth: 2,
        borderRadius: 8,
        borderSkipped: false,
      },
    ],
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
            weight: 'bold',
          },
        },
      },
    },
    scales: {
      x: {
        ticks: {
          color: '#ffffff',
          font: {
            size: 12,
            weight: '600',
          },
        },
        grid: {
          color: '#333333',
        },
      },
      y: {
        ticks: {
          color: '#ffffff',
          font: {
            size: 12,
            weight: '600',
          },
        },
        grid: {
          color: '#333333',
        },
        min: 0,
        max: 10,
      },
    },
  },
});
