const fs = require('node:fs');
const path = require('node:path');

const reportDir = path.resolve('reports');

fs.mkdirSync(reportDir, { recursive: true });

const resultsPath = path.join(reportDir, 'results.json');

if (!fs.existsSync(resultsPath)) {
    console.warn('Playwright JSON report not available.');
    process.exit(0);
}

const report = JSON.parse(
    fs.readFileSync(resultsPath, 'utf8')
);

const rows = [
    [
        'Test Case ID',
        'Test Case Name',
        'Browser',
        'Status',
        'Duration (Seconds)',
        'Retries',
        'Error Message'
    ]
];

let testId = 1;

const statusMapping = {
    expected: 'PASSED',
    unexpected: 'FAILED',
    skipped: 'SKIPPED',
    flaky: 'FLAKY'
};

function collectTests(suites = []) {

    for (const suite of suites) {

        for (const spec of suite.specs || []) {

            for (const test of spec.tests || []) {

                const results = test.results || [];

                const duration = results.reduce(
                    (sum, result) =>
                        sum + (result.duration || 0),
                    0
                );

                const lastResult =
                    results[results.length - 1];

                const errorMessage =
                    lastResult?.error?.message || '';

                rows.push([
                    `TC_${String(testId++).padStart(3, '0')}`,
                    spec.title,
                    test.projectName || 'Unknown',
                    statusMapping[test.status] || 'UNKNOWN',
                    (duration / 1000).toFixed(2),
                    Math.max(0, results.length - 1),
                    errorMessage
                ]);
            }
        }

        collectTests(suite.suites || []);
    }
}

collectTests(report.suites || []);

// Escape CSV values and prevent spreadsheet formula injection
function escapeCSV(value) {

    let text = String(value ?? '');

    if (/^[\s]*[=+\-@]/.test(text)) {
        text = "'" + text;
    }

    return `"${text.replace(/"/g, '""')}"`;
}

const csvContent = rows
    .map(row => row.map(escapeCSV).join(','))
    .join('\r\n');

fs.writeFileSync(
    path.join(reportDir, 'Test-Execution-Report.csv'),
    '\uFEFF' + csvContent,
    'utf8'
);

console.log('CSV execution report generated successfully.');
console.log(`Total test cases: ${testId - 1}`);