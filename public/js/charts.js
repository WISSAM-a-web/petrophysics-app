function renderPorosityChart() {
    const ctx = document.getElementById('porosityChart');
    if (!ctx) return;
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Sample 1','Sample 2','Sample 3','Sample 4'],
            datasets: [{
                label: 'Porosity %',
                data: [12, 18, 25, 20],
                backgroundColor: 'rgba(255, 159, 64, 0.7)',
                borderColor: 'rgba(255, 159, 64, 1)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { display: true } },
            scales: {
                y: { beginAtZero: true, max: 30 }
            }
        }
    });
}

// 2️⃣ مخطط Permeability
function renderPermeabilityChart() {
    const ctx = document.getElementById('permChart');
    if (!ctx) return;
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Depth 1','Depth 2','Depth 3','Depth 4'],
            datasets: [{
                label: 'Permeability (mD)',
                data: [100, 250, 150, 300],
                fill: false,
                borderColor: 'rgba(54, 162, 235, 1)',
                tension: 0.3
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { display: true } },
            scales: { y: { beginAtZero: true } }
        }
    });
}

// 3️⃣ مخطط Well Logging
function renderWellLogChart() {
    const ctx = document.getElementById('logChart');
    if (!ctx) return;
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: [1000,1100,1200,1300,1400],
            datasets: [
                { label:'Gamma Ray', data:[60,70,55,80,65], borderColor:'rgba(75, 192, 192, 1)', fill:false },
                { label:'Resistivity', data:[20,25,22,28,24], borderColor:'rgba(255, 99, 132, 1)', fill:false }
            ]
        },
        options: {
            responsive: true,
            plugins: { legend: { display: true } },
            scales: { y: { beginAtZero: true } }
        }
    });
}

// 4️⃣ مخطط Saturation
function renderSaturationChart() {
    const ctx = document.getElementById('saturationChart');
    if (!ctx) return;
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Water','Oil','Gas'],
            datasets: [{
                label: 'Saturation %',
                data: [40, 50, 10],
                backgroundColor: [
                    'rgba(54, 162, 235, 0.7)',
                    'rgba(255, 206, 86, 0.7)',
                    'rgba(255, 99, 132, 0.7)'
                ],
                borderColor: [
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 206, 86, 1)',
                    'rgba(255, 99, 132, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: { responsive: true }
    });
}

// 🔹 استدعاء جميع المخططات عند تحميل الصفحة
window.onload = function() {
    renderPorosityChart();
    renderPermeabilityChart();
    renderWellLogChart();
    renderSaturationChart();
}
