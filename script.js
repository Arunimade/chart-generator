let myChart = null;

// Beautiful predefined color palette (looks professional)
const chartColors = [
  '#4e79a7', '#f28e2c', '#e15759', '#76b7b2', '#59a14f',
  '#edc949', '#af7aa1', '#ff9da7', '#9c755f', '#bab0ac'
];

document.getElementById('generateBtn').addEventListener('click', generateChart);

function generateChart() {
  const rawData = document.getElementById('dataInput').value.trim();
  const chartType = document.getElementById('chartType').value;

  if (!rawData) {
    alert('Please enter some data!');
    return;
  }

  const lines = rawData.split('\n').map(line => line.trim()).filter(line => line);
  if (lines.length < 2) {
    alert('Please provide at least a header row and one data row.');
    return;
  }

  const headers = lines[0].split(',').map(h => h.trim());
  const labels = [];
  const datasets = [];

  // Create datasets
  for (let i = 1; i < headers.length; i++) {
    datasets.push({
      label: headers[i],
      data: [],
      backgroundColor: chartColors[(i - 1) % chartColors.length] + (chartType === 'line' || chartType === 'radar' ? '44' : '88'), // semi-transparent for line/radar
      borderColor: chartColors[(i - 1) % chartColors.length],
      borderWidth: 3,
      pointBackgroundColor: chartColors[(i - 1) % chartColors.length],
      tension: 0.4, // smooth lines
      fill: chartType === 'line' ? true : false
    });
  }

  // Parse data rows
  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(',').map(v => v.trim());
    if (values.length !== headers.length) continue;

    labels.push(values[0]);
    for (let j = 1; j < values.length; j++) {
      const num = parseFloat(values[j]);
      datasets[j - 1].data.push(isNaN(num) ? 0 : num);
    }
  }

  // Destroy old chart
  if (myChart) myChart.destroy();

  const ctx = document.getElementById('myChart').getContext('2d');
  myChart = new Chart(ctx, {
    type: chartType,
    data: { labels, datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top',
          labels: { font: { size: 14 }, padding: 20 }
        },
        title: {
          display: true,
          text: 'Custom Chart',
          font: { size: 20 },
          padding: 20
        }
      },
      scales: (chartType === 'pie' || chartType === 'doughnut' || chartType === 'polarArea') ? {} : {
        y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.05)' } },
        x: { grid: { color: 'rgba(0,0,0,0.05)' } }
      }
    }
  });
}

// Load sample data on start
window.onload = function () {
  document.getElementById('dataInput').value = `Product,2022,2023,2024
iPhone,85,92,108
MacBook,62,78,95
iPad,48,55,62
Watch,35,48,70
AirPods,28,42,58`;
  generateChart();
};