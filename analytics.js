// NIFTY 50 Analytics Engine - Frontend Version

const MONTHS = ['Kartak', 'Magshar', 'Posh', 'Maha', 'Fagun', 'Chaitra', 'Vaishakh', 'Jeth', 'Ashadh', 'Shravan', 'Bhadarvo', 'Aaso'];

let niftyData = [];

// Load data on page load
document.addEventListener('DOMContentLoaded', function() {
    const dataScript = document.getElementById('data-source');
    if (dataScript) {
        niftyData = JSON.parse(dataScript.textContent);
        initializePage();
    }
});

function initializePage() {
    // Update total records count
    document.getElementById('total-records').textContent = niftyData.length;

    // Populate month grid
    const monthGrid = document.getElementById('month-grid');
    monthGrid.innerHTML = '';

    MONTHS.forEach(month => {
        const card = document.createElement('div');
        card.className = 'month-card';
        card.innerHTML = `
            <h3>${month}</h3>
            <div class="actions">
                <a class="amavasya" onclick="showAnalytics('${month}', 'Amavasya')">Amavasya</a>
                <a class="purnima" onclick="showAnalytics('${month}', 'Purnima')">Purnima</a>
            </div>
        `;
        monthGrid.appendChild(card);
    });

    // Calculate overall statistics
    calculateOverallStats();
}

function showAnalytics(month, type) {
    const modal = document.getElementById('analytics-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');

    modalTitle.textContent = `${month} - ${type} Analytics`;
    modal.style.display = 'block';

    // Filter data
    const filteredData = niftyData.filter(record => 
        record.gujarati_month === month && record.festival_type === type
    );

    if (filteredData.length === 0) {
        modalBody.innerHTML = '<p>No data available for this selection.</p>';
        return;
    }

    // Calculate analytics
    const stats = calculateStats(filteredData);
    const volatility = calculateVolatility(filteredData);
    const patterns = calculatePatterns(filteredData);

    // Generate HTML
    modalBody.innerHTML = `
        <div class="filter-section">
            <div class="filter-form">
                <label>Records: <strong>${filteredData.length}</strong></label>
            </div>
        </div>

        <div class="analytics-dashboard">
            <div class="dashboard-card up-card">
                <div class="card-icon">📈</div>
                <div class="card-content">
                    <h3>UP Probability</h3>
                    <div class="card-value">${stats.upProbability.toFixed(1)}%</div>
                    <div class="card-subtitle">${stats.upCount} observations</div>
                </div>
            </div>

            <div class="dashboard-card down-card">
                <div class="card-icon">📉</div>
                <div class="card-content">
                    <h3>DOWN Probability</h3>
                    <div class="card-value">${stats.downProbability.toFixed(1)}%</div>
                    <div class="card-subtitle">${stats.downCount} observations</div>
                </div>
            </div>

            <div class="dashboard-card neutral-card">
                <div class="card-icon">➡️</div>
                <div class="card-content">
                    <h3>Unchanged</h3>
                    <div class="card-value">${stats.unchangedProbability.toFixed(1)}%</div>
                    <div class="card-subtitle">${stats.unchangedCount} observations</div>
                </div>
            </div>

            <div class="dashboard-card avg-up-card">
                <div class="card-icon">⬆️</div>
                <div class="card-content">
                    <h3>Avg UP Return</h3>
                    <div class="card-value">${stats.avgPositive.toFixed(2)}%</div>
                    <div class="card-subtitle">Average positive movement</div>
                </div>
            </div>

            <div class="dashboard-card avg-down-card">
                <div class="card-icon">⬇️</div>
                <div class="card-content">
                    <h3>Avg DOWN Return</h3>
                    <div class="card-value">${stats.avgNegative.toFixed(2)}%</div>
                    <div class="card-subtitle">Average negative movement</div>
                </div>
            </div>

            <div class="dashboard-card overall-card">
                <div class="card-icon">📊</div>
                <div class="card-content">
                    <h3>Overall Average</h3>
                    <div class="card-value ${stats.overallAverage >= 0 ? 'positive' : 'negative'}">
                        ${stats.overallAverage.toFixed(2)}%
                    </div>
                    <div class="card-subtitle">Including zero returns</div>
                </div>
            </div>

            <div class="dashboard-card max-up-card">
                <div class="card-icon">🔝</div>
                <div class="card-content">
                    <h3>Max UP Return</h3>
                    <div class="card-value positive">${stats.maxPositive.toFixed(2)}%</div>
                    <div class="card-subtitle">Historical best</div>
                </div>
            </div>

            <div class="dashboard-card max-down-card">
                <div class="card-icon">🔻</div>
                <div class="card-content">
                    <h3>Max DOWN Return</h3>
                    <div class="card-value negative">${stats.maxNegative.toFixed(2)}%</div>
                    <div class="card-subtitle">Historical worst</div>
                </div>
            </div>

            <div class="dashboard-card volatility-card">
                <div class="card-icon">📉</div>
                <div class="card-content">
                    <h3>Volatility</h3>
                    <div class="card-value">${volatility.classification}</div>
                    <div class="card-subtitle">Std Dev: ${volatility.stdDev.toFixed(2)}%</div>
                </div>
            </div>
        </div>

        <div class="charts-section">
            <div class="chart-row">
                <div class="chart-container">
                    <h3>Direction Distribution</h3>
                    <canvas id="direction-chart"></canvas>
                </div>
                <div class="chart-container">
                    <h3>Yearly Returns</h3>
                    <canvas id="yearly-chart"></canvas>
                </div>
            </div>
        </div>

        <div class="pattern-analysis">
            <h2>Historical Pattern Analysis</h2>
            <div class="pattern-grid">
                <div class="pattern-item">
                    <label>Most Frequent Direction:</label>
                    <span class="pattern-value ${patterns.mostFrequentDirection === 'UP' ? 'positive' : 'negative'}">
                        ${patterns.mostFrequentDirection}
                    </span>
                </div>
                <div class="pattern-item">
                    <label>Highest Return Year:</label>
                    <span class="pattern-value positive">${patterns.highestReturnYear} (${patterns.highestReturn.toFixed(2)}%)</span>
                </div>
                <div class="pattern-item">
                    <label>Lowest Return Year:</label>
                    <span class="pattern-value negative">${patterns.lowestReturnYear} (${patterns.lowestReturn.toFixed(2)}%)</span>
                </div>
                <div class="pattern-item">
                    <label>Positive Closes:</label>
                    <span class="pattern-value">${patterns.positiveCloses} times</span>
                </div>
                <div class="pattern-item">
                    <label>Negative Closes:</label>
                    <span class="pattern-value">${patterns.negativeCloses} times</span>
                </div>
                <div class="pattern-item">
                    <label>Pattern Consistency:</label>
                    <span class="pattern-value ${patterns.consistency === 'Consistent' ? 'positive' : 'neutral'}">
                        ${patterns.consistency}
                    </span>
                </div>
            </div>
        </div>

        <div class="volatility-details">
            <h2>Volatility Analysis</h2>
            <div class="volatility-grid">
                <div class="volatility-item">
                    <label>Standard Deviation:</label>
                    <span class="volatility-value">${volatility.stdDev.toFixed(2)}%</span>
                </div>
                <div class="volatility-item">
                    <label>Return Range:</label>
                    <span class="volatility-value">${volatility.range.toFixed(2)}%</span>
                </div>
                <div class="volatility-item">
                    <label>25th Percentile:</label>
                    <span class="volatility-value">${volatility.p25.toFixed(2)}%</span>
                </div>
                <div class="volatility-item">
                    <label>75th Percentile:</label>
                    <span class="volatility-value">${volatility.p75.toFixed(2)}%</span>
                </div>
                <div class="volatility-item">
                    <label>Median Return:</label>
                    <span class="volatility-value">${stats.median.toFixed(2)}%</span>
                </div>
            </div>
        </div>

        <div class="market-summary">
            <h2>Historical Market Behaviour Summary</h2>
            <div class="summary-content">
                <p>${generateSummary(filteredData, stats, volatility)}</p>
            </div>
        </div>
    `;

    // Render charts after DOM is updated
    setTimeout(() => {
        renderCharts(filteredData, stats);
    }, 100);
}

// Close modal
document.querySelector('.close').onclick = function() {
    document.getElementById('analytics-modal').style.display = 'none';
};

window.onclick = function(event) {
    const modal = document.getElementById('analytics-modal');
    if (event.target == modal) {
        modal.style.display = 'none';
    }
};

function calculateStats(data) {
    const validData = data.filter(r => r.percent_change !== null && r.percent_change !== '');
    const upData = validData.filter(r => r.percent_change > 0);
    const downData = validData.filter(r => r.percent_change < 0);
    const unchangedData = validData.filter(r => r.percent_change === 0);

    const total = validData.length;
    const percentChanges = validData.map(r => r.percent_change);
    
    const overallAvg = total > 0 ? percentChanges.reduce((a, b) => a + b, 0) / total : 0;
    const avgPositive = upData.length > 0 ? upData.reduce((a, b) => a + b.percent_change, 0) / upData.length : 0;
    const avgNegative = downData.length > 0 ? downData.reduce((a, b) => a + b.percent_change, 0) / downData.length : 0;
    
    const sorted = [...percentChanges].sort((a, b) => a - b);
    const median = total > 0 ? (total % 2 === 0 ? (sorted[total/2 - 1] + sorted[total/2]) / 2 : sorted[Math.floor(total/2)]) : 0;
    const maxPositive = upData.length > 0 ? Math.max(...upData.map(r => r.percent_change)) : 0;
    const maxNegative = downData.length > 0 ? Math.min(...downData.map(r => r.percent_change)) : 0;

    return {
        total,
        upCount: upData.length,
        downCount: downData.length,
        unchangedCount: unchangedData.length,
        upProbability: total > 0 ? (upData.length / total) * 100 : 0,
        downProbability: total > 0 ? (downData.length / total) * 100 : 0,
        unchangedProbability: total > 0 ? (unchangedData.length / total) * 100 : 0,
        overallAverage: overallAvg,
        avgPositive,
        avgNegative,
        median,
        maxPositive,
        maxNegative
    };
}

function calculateVolatility(data) {
    const validData = data.filter(r => r.percent_change !== null && r.percent_change !== '');
    const percentChanges = validData.map(r => r.percent_change);
    const count = percentChanges.length;

    if (count < 2) {
        return {
            stdDev: 0,
            range: 0,
            p25: 0,
            p75: 0,
            classification: 'Insufficient data'
        };
    }

    const mean = percentChanges.reduce((a, b) => a + b, 0) / count;
    const variance = percentChanges.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / count;
    const stdDev = Math.sqrt(variance);
    const range = Math.max(...percentChanges) - Math.min(...percentChanges);

    const sorted = [...percentChanges].sort((a, b) => a - b);
    const p25Index = Math.floor(count * 0.25);
    const p75Index = Math.floor(count * 0.75);
    const p25 = sorted[p25Index] || 0;
    const p75 = sorted[p75Index] || 0;

    let classification = 'Low';
    if (stdDev > 1.5) classification = 'High';
    else if (stdDev > 0.8) classification = 'Moderate';

    return {
        stdDev,
        range,
        p25,
        p75,
        classification
    };
}

function calculatePatterns(data) {
    const validData = data.filter(r => r.percent_change !== null && r.percent_change !== '');
    const upData = validData.filter(r => r.percent_change > 0);
    const downData = validData.filter(r => r.percent_change < 0);

    // Find best and worst years
    const yearlyReturns = {};
    validData.forEach(r => {
        if (!yearlyReturns[r.year] || r.percent_change > yearlyReturns[r.year]) {
            yearlyReturns[r.year] = r.percent_change;
        }
    });

    const years = Object.keys(yearlyReturns);
    const highestReturnYear = years.length > 0 ? years.reduce((a, b) => yearlyReturns[a] > yearlyReturns[b] ? a : b) : null;
    const lowestReturnYear = years.length > 0 ? years.reduce((a, b) => yearlyReturns[a] < yearlyReturns[b] ? a : b) : null;

    // Check consistency
    const yearlyUpRates = [];
    Object.keys(yearlyReturns).forEach(year => {
        const yearData = data.filter(r => r.year == parseInt(year));
        const upCount = yearData.filter(r => r.percent_change > 0).length;
        yearlyUpRates.push((upCount / yearData.length) * 100);
    });

    const avgRate = yearlyUpRates.length > 0 ? yearlyUpRates.reduce((a, b) => a + b, 0) / yearlyUpRates.length : 0;
    const variance = yearlyUpRates.length > 0 ? yearlyUpRates.reduce((a, b) => a + Math.pow(b - avgRate, 2), 0) / yearlyUpRates.length : 0;
    const stdDev = Math.sqrt(variance);
    const consistency = stdDev < 15 ? 'Consistent' : 'Variable';

    return {
        mostFrequentDirection: upData.length > downData.length ? 'UP' : 'DOWN',
        highestReturnYear: highestReturnYear,
        highestReturn: highestReturnYear ? yearlyReturns[highestReturnYear] : 0,
        lowestReturnYear: lowestReturnYear,
        lowestReturn: lowestReturnYear ? yearlyReturns[lowestReturnYear] : 0,
        positiveCloses: upData.length,
        negativeCloses: downData.length,
        consistency
    };
}

function generateSummary(data, stats, volatility) {
    const total = data.length;
    const upProb = stats.upProbability.toFixed(1);
    const downProb = stats.downProbability.toFixed(1);
    const avgUp = stats.avgPositive.toFixed(2);
    const avgDown = stats.avgNegative.toFixed(2);
    const volClass = volatility.classification;

    return `Based on ${total} historical observations, NIFTY 50 closed positively in ${upProb}% of observations and negatively in ${downProb}%. The average positive return was ${avgUp}%, while the average negative return was ${avgDown}%. Historical volatility was classified as ${volClass}.`;
}

function renderCharts(data, stats) {
    // Direction Doughnut Chart
    const directionCtx = document.getElementById('direction-chart');
    if (directionCtx) {
        new Chart(directionCtx, {
            type: 'doughnut',
            data: {
                labels: ['UP', 'DOWN', 'Unchanged'],
                datasets: [{
                    data: [stats.upCount, stats.downCount, stats.unchangedCount],
                    backgroundColor: ['#28a745', '#dc3545', '#6c757d'],
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { position: 'bottom' }
                }
            }
        });
    }

    // Yearly Returns Bar Chart
    const yearlyCtx = document.getElementById('yearly-chart');
    if (yearlyCtx) {
        const yearlyData = {};
        data.forEach(r => {
            if (!yearlyData[r.year]) yearlyData[r.year] = [];
            yearlyData[r.year].push(r.percent_change);
        });

        const years = Object.keys(yearlyData).sort();
        const returns = years.map(year => yearlyData[year][0]); // First return per year

        new Chart(yearlyCtx, {
            type: 'bar',
            data: {
                labels: years,
                datasets: [{
                    label: 'Return %',
                    data: returns,
                    backgroundColor: returns.map(v => v >= 0 ? '#28a745' : '#dc3545'),
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    y: { beginAtZero: true }
                }
            }
        });
    }
}

function calculateOverallStats() {
    const amavasyaData = niftyData.filter(r => r.festival_type === 'Amavasya');
    const purnimaData = niftyData.filter(r => r.festival_type === 'Purnima');

    const amavasyaStats = calculateStats(amavasyaData);
    const purnimaStats = calculateStats(purnimaData);

    document.getElementById('amavasya-stats').innerHTML = `
        <div class="stat-row">
            <span class="stat-label">Total Records:</span>
            <span class="stat-value">${amavasyaStats.total}</span>
        </div>
        <div class="stat-row">
            <span class="stat-label">UP:</span>
            <span class="stat-value value-up">${amavasyaStats.upCount} (${amavasyaStats.upProbability.toFixed(1)}%)</span>
        </div>
        <div class="stat-row">
            <span class="stat-label">DOWN:</span>
            <span class="stat-value value-down">${amavasyaStats.downCount} (${amavasyaStats.downProbability.toFixed(1)}%)</span>
        </div>
        <div class="stat-row">
            <span class="stat-label">Avg Return:</span>
            <span class="stat-value">${amavasyaStats.overallAverage.toFixed(2)}%</span>
        </div>
    `;

    document.getElementById('purnima-stats').innerHTML = `
        <div class="stat-row">
            <span class="stat-label">Total Records:</span>
            <span class="stat-value">${purnimaStats.total}</span>
        </div>
        <div class="stat-row">
            <span class="stat-label">UP:</span>
            <span class="stat-value value-up">${purnimaStats.upCount} (${purnimaStats.upProbability.toFixed(1)}%)</span>
        </div>
        <div class="stat-row">
            <span class="stat-label">DOWN:</span>
            <span class="stat-value value-down">${purnimaStats.downCount} (${purnimaStats.downProbability.toFixed(1)}%)</span>
        </div>
        <div class="stat-row">
            <span class="stat-label">Avg Return:</span>
            <span class="stat-value">${purnimaStats.overallAverage.toFixed(2)}%</span>
        </div>
    `;

    // Render comparison chart
    setTimeout(() => {
        const comparisonCtx = document.getElementById('comparison-chart');
        if (comparisonCtx) {
            new Chart(comparisonCtx, {
                type: 'bar',
                data: {
                    labels: ['Amavasya', 'Purnima'],
                    datasets: [{
                        label: 'UP Probability',
                        data: [amavasyaStats.upProbability, purnimaStats.upProbability],
                        backgroundColor: ['#28a745', '#28a745'],
                    }, {
                        label: 'DOWN Probability',
                        data: [amavasyaStats.downProbability, purnimaStats.downProbability],
                        backgroundColor: ['#dc3545', '#dc3545'],
                    }]
                },
                options: {
                    responsive: true,
                    scales: {
                        y: { beginAtZero: true, max: 100 }
                    }
                }
            });
        }
    }, 200);
}
