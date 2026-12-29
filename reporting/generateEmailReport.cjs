const fs = require('node:fs');
const path = require('node:path');

const reportDir = path.resolve('reports');

fs.mkdirSync(reportDir, { recursive: true });

const resultsPath = path.join(reportDir, 'results.json');

const reportAvailable = fs.existsSync(resultsPath);

const report = reportAvailable
    ? JSON.parse(fs.readFileSync(resultsPath, 'utf8'))
    : {};

const stats = report.stats || {};

// Execution statistics
const passed = stats.expected || 0;
const failed = stats.unexpected || 0;
const skipped = stats.skipped || 0;
const flaky = stats.flaky || 0;

const total = passed + failed + skipped + flaky;

const passPercentage = total > 0
    ? ((passed / total) * 100).toFixed(2)
    : '0.00';

// Execution duration
const durationSeconds = Math.round(
    (stats.duration || 0) / 1000
);

const duration =
    `${Math.floor(durationSeconds / 60)}m ` +
    `${durationSeconds % 60}s`;

// Execution status
const testOutcome = process.env.TEST_OUTCOME || 'unknown';

const status = !reportAvailable
    ? 'REPORT UNAVAILABLE'
    : failed > 0 || testOutcome === 'failure'
        ? 'FAILED'
        : testOutcome !== 'success' || total === 0
            ? 'INCOMPLETE'
            : flaky > 0
                ? 'PASSED WITH FLAKY TESTS'
                : 'PASSED';

const statusColor = status === 'PASSED'
    ? '#16a34a'
    : status === 'FAILED'
        ? '#dc2626'
        : '#d97706';

// GitHub execution details
const repository = process.env.GITHUB_REPOSITORY || 'Local';
const branch = process.env.GITHUB_REF_NAME || 'Local';
const runId = process.env.GITHUB_RUN_ID || '';
const runNumber = process.env.GITHUB_RUN_NUMBER || 'Local';
const actor = process.env.GITHUB_ACTOR || 'Local';
const event = process.env.GITHUB_EVENT_NAME || 'Manual';
const environment = process.env.NODE_ENV || 'dev';

const serverUrl =
    process.env.GITHUB_SERVER_URL || 'https://github.com';

const executionUrl =
    `${serverUrl}/${repository}/actions/runs/${runId}`;

const allureUrl = process.env.ALLURE_REPORT_URL || '';

const executionDate = new Date(
    stats.startTime || Date.now()
).toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata'
});

// Escape dynamic HTML values
const escape = value => String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

// Extract individual test results
const testRows = [];

function collectTests(suites = []) {

    for (const suite of suites) {

        for (const spec of suite.specs || []) {

            for (const test of spec.tests || []) {

                const outcome = test.status || 'unknown';

                const labels = {
                    expected: 'PASSED',
                    unexpected: 'FAILED',
                    skipped: 'SKIPPED',
                    flaky: 'FLAKY'
                };

                const colors = {
                    expected: '#16a34a',
                    unexpected: '#dc2626',
                    skipped: '#64748b',
                    flaky: '#d97706'
                };

                const testDuration = (test.results || [])
                    .reduce(
                        (sum, result) =>
                            sum + (result.duration || 0),
                        0
                    );

                testRows.push(`
                    <tr>
                        <td>${escape(spec.title)}</td>
                        <td>${escape(test.projectName || '-')}</td>
                        <td style="color:${colors[outcome] || '#64748b'};
                                   font-weight:bold;">
                            ${labels[outcome] || 'UNKNOWN'}
                        </td>
                        <td>${(testDuration / 1000).toFixed(2)}s</td>
                    </tr>
                `);
            }
        }

        collectTests(suite.suites || []);
    }
}

collectTests(report.suites || []);

const summaryCard = (label, value, color) => `
    <td style="padding:15px;text-align:center;
               background:#f1f5f9;border:4px solid white;">
        <div style="font-size:12px;color:#64748b;">
            ${label}
        </div>
        <div style="font-size:28px;font-weight:bold;
                    color:${color};">
            ${value}
        </div>
    </td>
`;

const details = {
    'Repository': repository,
    'Environment': environment.toUpperCase(),
    'Branch': branch,
    'Execution ID': `#${runNumber}`,
    'Triggered By': actor,
    'Trigger Event': event,
    'Execution Date (IST)': executionDate,
    'Duration': duration,
    'Framework': 'Playwright + JavaScript'
};

const detailRows = Object.entries(details)
    .map(([key, value]) => `
        <tr>
            <td><strong>${escape(key)}</strong></td>
            <td>${escape(value)}</td>
        </tr>
    `).join('');

const html = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <style>
        body {
            font-family: Arial, sans-serif;
            background: #f1f5f9;
            color: #334155;
        }

        table {
            border-collapse: collapse;
            width: 100%;
        }

        th, td {
            padding: 12px;
            border-bottom: 1px solid #e2e8f0;
            text-align: left;
            font-size: 13px;
        }

        th {
            background: #142c48;
            color: white;
        }
    </style>
</head>

<body>

<div style="max-width:850px;margin:20px auto;
            background:white;padding:24px;">

    <div style="background:#142c48;color:white;
                padding:25px;border-radius:8px;">

        <h1 style="margin:0;font-size:24px;">
            Salesforce Automation Framework
        </h1>

        <p>Automated Test Execution Report</p>

        <p>GitHub Actions | Playwright | CI/CD</p>

    </div>

    <h2>Execution Summary</h2>

    <p>
        Overall Status:
        <strong style="color:${statusColor};">
            ${status}
        </strong>
    </p>

    <table>
        <tr>
            ${summaryCard('Total', total, '#2563eb')}
            ${summaryCard('Passed', passed, '#16a34a')}
            ${summaryCard('Failed', failed, '#dc2626')}
            ${summaryCard('Skipped', skipped, '#64748b')}
            ${summaryCard('Flaky', flaky, '#d97706')}
        </tr>
    </table>

    <h3>Pass Percentage: ${passPercentage}%</h3>

    <div style="background:#e2e8f0;height:12px;
                border-radius:6px;">

        <div style="background:#16a34a;height:12px;
                    width:${passPercentage}%;
                    border-radius:6px;">
        </div>

    </div>

    <h2>Execution Details</h2>

    <table>
        ${detailRows}
    </table>

    <h2>Detailed Test Results</h2>

    <table>
        <tr>
            <th>Test Case</th>
            <th>Browser / Project</th>
            <th>Status</th>
            <th>Duration</th>
        </tr>

        ${testRows.length
            ? testRows.join('')
            : '<tr><td colspan="4">No test results available.</td></tr>'}
    </table>

    <h2>Detailed Reports</h2>

    <p>
        ${allureUrl ? `
            <a href="${escape(allureUrl)}"
               style="background:#142c48;color:white;
                      padding:12px 18px;text-decoration:none;
                      border-radius:5px;display:inline-block;">
                View Allure Report
            </a>
        ` : ''}

        <a href="${escape(executionUrl)}"
           style="background:#2563eb;color:white;
                  padding:12px 18px;text-decoration:none;
                  border-radius:5px;display:inline-block;">
            View GitHub Execution
        </a>
    </p>

    <h2>Report Attachments</h2>

    <p>
        Available Allure and Playwright reports are
        attached as ZIP files, subject to email size limits.
        Complete reports are also available in GitHub Artifacts.
    </p>

    <hr style="border:0;border-top:1px solid #e2e8f0;">

    <p style="font-size:12px;color:#64748b;">
        This is an automated email generated by the
        Salesforce Automation Framework.
        Please do not reply to this email.
    </p>

</div>

</body>
</html>
`;

fs.writeFileSync(
    path.join(reportDir, 'email-report.html'),
    html
);

console.log('HTML email report generated successfully.');
console.log({
    total,
    passed,
    failed,
    skipped,
    flaky,
    passPercentage,
    status,
    duration
});

// Set dynamic email subject for GitHub Actions
if (process.env.GITHUB_OUTPUT) {

    fs.appendFileSync(
        process.env.GITHUB_OUTPUT,
        `subject=Salesforce Automation | ${status} | Run #${runNumber} | ${passed}/${total} Passed\n`
    );
}