const fs = require('node:fs');
const path = require('node:path');
const reportDir = path.resolve('reports');
fs.mkdirSync(reportDir, { recursive: true });
const resultsPath = path.join(reportDir, 'results.json');
let report = {};
let reportAvailable = false;
try {
    report = JSON.parse(fs.readFileSync(resultsPath, 'utf8'));
    reportAvailable = !!report.stats;
} catch (error) {
    console.warn('Playwright JSON report unavailable:', error.message);
}
const stats = report.stats || {};
const passed = stats.expected || 0;
const failed = stats.unexpected || 0;
const skipped = stats.skipped || 0;
const flaky = stats.flaky || 0;
const total = passed + failed + skipped + flaky;
const passPercentage = total ? ((passed / total) * 100).toFixed(2) : '0.00';
const seconds = Math.round((stats.duration || 0) / 1000);
const duration = `${Math.floor(seconds / 60)}m ${seconds % 60}s`;
const outcome = process.env.TEST_OUTCOME || 'unknown';
const status = failed > 0 || outcome === 'failure' ? 'FAILED'
    : !reportAvailable ? 'REPORT UNAVAILABLE'
    : outcome !== 'success' || total === 0 || skipped === total ? 'INCOMPLETE'
    : flaky > 0 ? 'PASSED WITH FLAKY TESTS' : 'PASSED';
const statusColor = status === 'PASSED' ? '#16a34a' : status === 'FAILED' ? '#dc2626' : '#d97706';
const repository = process.env.GITHUB_REPOSITORY || 'Local';
const runId = process.env.GITHUB_RUN_ID || '';
const runNumber = process.env.GITHUB_RUN_NUMBER || 'Local';
const executionUrl = runId ? `${process.env.GITHUB_SERVER_URL || 'https://github.com'}/${repository}/actions/runs/${runId}` : '';
const allureUrl = process.env.ALLURE_REPORT_URL || '';
const csvAvailable = fs.existsSync(path.join(reportDir, 'Test-Execution-Report.csv'));
const escape = value => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const details = {
    Repository: repository,
    Environment: (process.env.NODE_ENV || 'dev').toUpperCase(),
    Branch: process.env.GITHUB_REF_NAME || 'Local',
    'Execution ID': `#${runNumber}`,
    'Triggered By': process.env.GITHUB_ACTOR || 'Local',
    'Trigger Event': process.env.GITHUB_EVENT_NAME || 'Manual',
    'Execution Date (IST)': new Date(stats.startTime || Date.now()).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
    Duration: duration,
    Framework: 'Playwright + JavaScript'
};
const labels = { expected: 'PASSED', unexpected: 'FAILED', skipped: 'SKIPPED', flaky: 'FLAKY' };
const colors = { expected: '#16a34a', unexpected: '#dc2626', skipped: '#64748b', flaky: '#d97706' };
const cell = (value, style = '') => `<td style="padding:10px;border-bottom:1px solid #e2e8f0;font-size:13px;${style}">${escape(value)}</td>`;
const testRows = [];
function collectTests(suites = []) {
    for (const suite of suites) {
        for (const spec of suite.specs || []) {
            for (const test of spec.tests || []) {
                const duration = (test.results || []).reduce((sum, result) => sum + (result.duration || 0), 0);
                testRows.push(`<tr>${cell(spec.title)}${cell(test.projectName || '-')}${cell(labels[test.status] || 'UNKNOWN', `color:${colors[test.status] || '#64748b'};font-weight:bold;`)}${cell(`${(duration / 1000).toFixed(2)}s`)}</tr>`);
            }
        }
        collectTests(suite.suites || []);
    }
}
collectTests(report.suites || []);
const summaryCard = (label, value, color) => `<td style="padding:12px;text-align:center;background:#f1f5f9;border:3px solid white;"><div style="font-size:12px;color:#64748b;">${label}</div><div style="font-size:26px;font-weight:bold;color:${color};">${value}</div></td>`;
const detailRows = Object.entries(details).map(([key, value]) => `<tr>${cell(key, 'font-weight:bold;')}${cell(value)}</tr>`).join('');
const link = (url, label) => `<a href="${escape(url)}" style="background:#142c48;color:white;padding:12px 18px;text-decoration:none;border-radius:5px;display:inline-block;margin:4px;">${escape(label)}</a>`;
const html = `<!DOCTYPE html>
<html><head><meta charset="UTF-8"></head>
<body style="font-family:Arial,sans-serif;background:#f1f5f9;color:#334155;">
<div style="max-width:850px;margin:20px auto;background:white;padding:24px;">
<div style="background:#142c48;color:white;padding:25px;border-radius:8px;">
<h1 style="margin:0;font-size:24px;">Salesforce Automation Framework</h1>
<p>Automated Test Execution Report</p><p>GitHub Actions | Playwright | CI/CD</p></div>
<h2>Execution Summary</h2><p>Overall Status: <strong style="color:${statusColor};">${status}</strong></p>
<table width="100%" style="border-collapse:collapse;"><tr>${summaryCard('Total',total,'#2563eb')}${summaryCard('Passed',passed,'#16a34a')}${summaryCard('Failed',failed,'#dc2626')}${summaryCard('Skipped',skipped,'#64748b')}${summaryCard('Flaky',flaky,'#d97706')}</tr></table>
<h3>Pass Percentage: ${reportAvailable && total ? `${passPercentage}%` : 'N/A'}</h3>
<p style="font-size:12px;">Passed without retries classified as flaky / total reported tests (including skipped).</p>
<h2>Execution Details</h2><table width="100%" style="border-collapse:collapse;">${detailRows}</table>
<h2>Detailed Test Results</h2><table width="100%" style="border-collapse:collapse;"><tr>${['Test Case','Browser / Project','Status','Duration'].map(label => `<th style="background:#142c48;color:white;padding:10px;text-align:left;">${label}</th>`).join('')}</tr>${testRows.length ? testRows.join('') : '<tr><td colspan="4">No test results available.</td></tr>'}</table>
<h2>Report Downloads</h2>
<p>${csvAvailable ? 'The detailed CSV execution summary is available for attachment to this email.' : 'CSV execution summary is not available for this run.'}</p>
<p>Complete Allure and Playwright reports are available through GitHub Artifacts when successfully uploaded. Sign in to GitHub if required.</p>
<p>${allureUrl ? link(allureUrl, 'View Allure Report') : ''}${executionUrl ? link(executionUrl, 'View GitHub Execution & Download Reports') : 'Reports are available in the local output folders.'}</p>
<hr style="border:0;border-top:1px solid #e2e8f0;"><p style="font-size:12px;color:#64748b;">This is an automated email generated by the Salesforce Automation Framework. Please do not reply.</p>
</div></body></html>`;
fs.writeFileSync(path.join(reportDir, 'email-report.html'), html);
console.log('HTML email report generated successfully.', { total, passed, failed, skipped, flaky, passPercentage, status, duration });
if (process.env.GITHUB_OUTPUT) {
    fs.appendFileSync(process.env.GITHUB_OUTPUT, `subject=Salesforce Automation | ${status} | Run #${runNumber} | ${passed}/${total} Passed\n`);
}
