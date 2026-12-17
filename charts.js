/*
 * Portfolio charts
 * Update the datasets below when you change figures. Keep source notes in index.html in sync.
 */

const palette = {
  navy: '#101828',
  teal: '#14B8A6',
  cobalt: '#7C8CFF',
  mint: '#5EEAD4',
  sky: '#38BDF8',
  amber: '#F59E0B',
  grid: 'rgba(167, 179, 199, 0.16)',
  text: '#C5CFDE',
  muted: '#A7B3C7',
  panel: '#17263A'
};

Chart.defaults.font.family = 'DM Sans, Arial, sans-serif';
Chart.defaults.color = palette.muted;
Chart.defaults.plugins.legend.display = false;
Chart.defaults.plugins.tooltip.backgroundColor = palette.navy;
Chart.defaults.plugins.tooltip.titleColor = '#FFFFFF';
Chart.defaults.plugins.tooltip.bodyColor = '#E7EEF7';
Chart.defaults.plugins.tooltip.padding = 11;
Chart.defaults.plugins.tooltip.displayColors = false;

const chartGrid = {
  color: palette.grid,
  drawBorder: false
};

const axisTicks = (size = 10) => ({
  color: palette.text,
  font: { size, weight: 600 }
});

// Dashboard chart 1: UK APP fraud losses by year (£ millions).
new Chart(document.getElementById('appLossChart'), {
  type: 'line',
  data: {
    labels: ['2020', '2021', '2022', '2023', '2024', '2025'],
    datasets: [{
      data: [420.7, 583.2, 485.2, 459.7, 484, 576.4],
      borderColor: palette.teal,
      backgroundColor: 'rgba(20, 184, 166, 0.16)',
      fill: true,
      tension: 0.34,
      borderWidth: 2.5,
      pointRadius: 4,
      pointHoverRadius: 6,
      pointBackgroundColor: [palette.cobalt, palette.amber, palette.teal, palette.sky, palette.mint, palette.cobalt],
      pointBorderColor: palette.panel,
      pointBorderWidth: 2
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      tooltip: {
        callbacks: { label: context => ` £${context.raw.toFixed(1)}m` }
      }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: axisTicks()
      },
      y: {
        beginAtZero: true,
        max: 700,
        ticks: { stepSize: 100, callback: value => `£${value}m` },
        grid: chartGrid
      }
    }
  }
});

// Dashboard chart 2: breach response time, in days.
new Chart(document.getElementById('responseChart'), {
  type: 'bar',
  data: {
    labels: ['Identify', 'Contain'],
    datasets: [
      {
        label: 'Extensive security AI',
        data: [148, 42],
        backgroundColor: palette.teal,
        borderRadius: 3,
        barThickness: 18
      },
      {
        label: 'No extensive use',
        data: [168, 64],
        backgroundColor: palette.cobalt,
        borderRadius: 3,
        barThickness: 18
      }
    ]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'bottom',
        labels: {
          usePointStyle: true,
          pointStyle: 'circle',
          color: palette.text,
          font: { size: 8 },
          boxWidth: 7,
          boxHeight: 7
        }
      },
      tooltip: {
        callbacks: { label: context => ` ${context.dataset.label}: ${context.raw} days` }
      }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: axisTicks(9)
      },
      y: {
        beginAtZero: true,
        max: 200,
        ticks: { stepSize: 50, callback: value => `${value}d` },
        grid: chartGrid
      }
    }
  }
});

// Dashboard chart 3: APP fraud case share and loss share by payment channel.
new Chart(document.getElementById('channelChart'), {
  type: 'bar',
  data: {
    labels: ['Online', 'Telecoms', 'Email', 'Other', 'Unknown'],
    datasets: [
      {
        label: 'Case share',
        data: [66, 17, 1, 5, 11],
        backgroundColor: palette.teal,
        borderRadius: 3,
        maxBarThickness: 14
      },
      {
        label: 'Loss share',
        data: [32, 28, 7, 8, 24],
        backgroundColor: palette.cobalt,
        borderRadius: 3,
        maxBarThickness: 14
      }
    ]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'bottom',
        labels: {
          usePointStyle: true,
          pointStyle: 'circle',
          color: palette.text,
          font: { size: 8 },
          boxWidth: 7,
          boxHeight: 7
        }
      },
      tooltip: {
        callbacks: { label: context => ` ${context.dataset.label}: ${context.raw}%` }
      }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: axisTicks(8)
      },
      y: {
        beginAtZero: true,
        max: 75,
        ticks: { stepSize: 15, callback: value => `${value}%` },
        grid: chartGrid
      }
    }
  }
});

// Dashboard chart 4: APP loss composition (£ millions).
new Chart(document.getElementById('mixChart'), {
  type: 'doughnut',
  data: {
    labels: ['Investment scams', 'Purchase scams', 'Other APP types'],
    datasets: [{
      data: [221.5, 118.1, 236.8],
      backgroundColor: [palette.teal, palette.cobalt, palette.mint],
      borderColor: palette.panel,
      borderWidth: 3,
      hoverOffset: 4
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '72%',
    plugins: {
      tooltip: {
        callbacks: { label: context => ` ${context.label}: £${context.raw.toFixed(1)}m` }
      }
    }
  }
});

// AI safeguards visual: reported access-control gap and arithmetic remainder.
new Chart(document.getElementById('controlGapChart'), {
  type: 'doughnut',
  data: {
    labels: ['Reported no AI access controls', 'Other responses (arithmetic remainder)'],
    datasets: [{
      data: [63, 37],
      backgroundColor: [palette.cobalt, '#34445A'],
      borderColor: palette.panel,
      borderWidth: 4,
      hoverOffset: 4
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '76%',
    plugins: {
      tooltip: {
        callbacks: { label: context => ` ${context.label}: ${context.raw}%` }
      }
    }
  }
});
