const fs = require('node:fs');
const path = require('node:path');

const reportDir = path.resolve('reports');
const resultsPath = path.join(reportDir, 'results.json');
const escape = value => String(value ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

const statuses = { expected: 'PASSED', unexpected: 'FAILED', skipped: 'SKIPPED', flaky: 'FLAKY' };
const colors = { PASSED: '#15803d', FAILED: '#b91c1c', SKIPPED: '#64748b', FLAKY: '#b45309', UNKNOWN: '#64748b' };

function readExecution() {
    fs.mkdirSync(reportDir, { recursive: true });
    let report = {};
    let available = false;
    try {
        report = JSON.parse(fs.readFileSync(resultsPath, 'utf8')) || {};
        available = Boolean(report.stats && typeof report.stats === 'object');
    } catch (error) {
        console.warn('Playwright results unavailable:', error.message);
    }

    const stats = available ? report.stats : {};
    const count = key => Number.isFinite(stats[key]) ? stats[key] : 0;
    const passed = count('expected'), failed = count('unexpected');
    const skipped = count('skipped'), flaky = count('flaky');
    const total = passed + failed + skipped + flaky;
    const passPercentage = available && total ? (passed / total * 100).toFixed(2) + '%' : 'N/A';
    const outcome = process.env.TEST_OUTCOME || (process.env.CI ? 'unknown' : (available ? 'success' : 'unknown'));
    const status = failed > 0 || outcome === 'failure' ? 'FAILED'
        : !available ? 'REPORT UNAVAILABLE'
        : outcome !== 'success' || total === 0 || total === skipped ? 'INCOMPLETE'
        : flaky > 0 ? 'PASSED WITH FLAKY TESTS' : 'PASSED';
    const statusColor = status === 'PASSED' ? colors.PASSED : status === 'FAILED' ? colors.FAILED : colors.FLAKY;
    const seconds = Math.round(count('duration') / 1000);
    const duration = available ? Math.floor(seconds / 60) + 'm ' + seconds % 60 + 's' : 'N/A';
    const repository = process.env.GITHUB_REPOSITORY || 'Local';
    const runId = process.env.GITHUB_RUN_ID || '';
    const executionUrl = runId
        ? (process.env.GITHUB_SERVER_URL || 'https://github.com') + '/' + repository + '/actions/runs/' + runId
        : '';
    const date = new Date(stats.startTime || Date.now());
    const rows = [];
    function collect(suites = [], parents = []) {
        for (const suite of suites) {
            const suitePath = [...parents, suite.title].filter(Boolean);
            for (const spec of suite.specs || []) {
                for (const test of spec.tests || []) {
                    const attempts = test.results || [];
                    const last = attempts[attempts.length - 1];
                    rows.push({
                        title: [...suitePath, spec.title].filter(Boolean).join(' / '),
                        project: test.projectName || '-',
                        status: statuses[test.status] || 'UNKNOWN',
                        duration: (attempts.reduce((sum, attempt) => sum + (attempt.duration || 0), 0) / 1000).toFixed(2),
                        retries: Math.max(0, attempts.length - 1),
                        error: last?.error?.message || last?.errors?.[0]?.message || ''
                    });
                }
            }
            collect(suite.suites || [], suitePath);
        }
    }
    if (available) collect(report.suites || []);
    return {
        available, total, passed, failed, skipped, flaky, passPercentage, outcome, status, statusColor,
        duration, rows, repository, runId, executionUrl,
        runNumber: process.env.GITHUB_RUN_NUMBER || 'Local',
        runAttempt: process.env.GITHUB_RUN_ATTEMPT || '1',
        branch: process.env.GITHUB_REF_NAME || 'Local',
        actor: process.env.GITHUB_ACTOR || 'Local',
        event: process.env.GITHUB_EVENT_NAME || 'Manual',
        environment: (process.env.NODE_ENV || 'dev').toUpperCase(),
        date: Number.isNaN(date.getTime()) ? 'N/A' : date.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
    };
}

function exists(file) { return fs.existsSync(path.resolve(file)); }
function output(name, value) {
    if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, name + '=' + String(value).replace(/[\r\n]/g, ' ') + '\n');
}
function safeHttp(value) {
    try {
        const u = new URL(value);
        return ['https:', 'http:'].includes(u.protocol) && !u.username && !u.password ? u.href : '';
    } catch { return ''; }
}

module.exports = { fs, path, reportDir, escape, colors, readExecution, exists, output, safeHttp };
