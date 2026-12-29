const { fs, path, reportDir, escape: e, colors, readExecution, output, safeHttp } = require('./reportUtils.cjs');
const r = readExecution();
const portal = safeHttp(process.env.REPORT_PORTAL_URL || '');
const base = portal ? portal.replace(/\/+$/, '') + '/' : '';
const mode = process.env.REPORT_MODE || 'summary';
const attached = (process.env.EMAIL_ATTACHMENT_FILES || '').split(',').filter(Boolean).map(f => path.basename(f));
const display = value => r.available ? value : '—';
const td = (v, css = '') => '<td style="padding:10px;border-bottom:1px solid #e2e8f0;font-size:13px;' + css + '">' + e(v) + '</td>';
const th = v => '<th style="background:#173551;color:#fff;text-align:left;padding:10px;font-size:12px">' + e(v) + '</th>';
const btn = (url, label) => '<a href="' + e(url) + '" style="background:#173551;color:#fff;padding:12px 15px;text-decoration:none;border-radius:5px;display:inline-block;margin:4px 4px 4px 0">' + e(label) + '</a>';
const metrics = [['Total',r.total,'#1d4ed8'],['Passed',r.passed,colors.PASSED],['Failed',r.failed,colors.FAILED],['Skipped',r.skipped,colors.SKIPPED],['Flaky',r.flaky,colors.FLAKY]];
const details = {
    Repository: r.repository, Environment: r.environment, Branch: r.branch,
    'Execution ID': '#' + r.runNumber + ' (attempt ' + r.runAttempt + ')',
    'Triggered by': r.actor, Event: r.event, 'Execution date (IST)': r.date, Duration: r.duration
};
const detailRows = Object.entries(details).map(([k,v]) => '<tr>' + td(k,'font-weight:bold;') + td(v) + '</tr>').join('');
const maxRows = mode === 'email' ? 100 : Infinity;
const rows = r.rows.slice(0, maxRows).map(t => '<tr>' + td(t.title) + td(t.project) + td(t.status,'font-weight:bold;color:' + (colors[t.status] || colors.UNKNOWN) + ';') + td(t.duration + 's') + td(t.retries) + '</tr>').join('');
const reportLinks = [
    base && btn(base,'Open All Reports Portal'),
    base && process.env.PORTAL_HAS_ALLURE === 'true' && btn(base + 'allure/','Allure Dashboard'),
    base && process.env.PORTAL_HAS_PLAYWRIGHT === 'true' && btn(base + 'playwright/','Playwright Report'),
    r.executionUrl && btn(r.executionUrl + '#artifacts','This Run & Artifacts')
].filter(Boolean).join('');
const html = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Salesforce Automation Execution Summary</title></head>' +
'<body style="margin:0;background:#eef2f7;color:#26384a;font-family:Arial,sans-serif"><div style="max-width:850px;margin:16px auto;background:#fff;padding:20px">' +
'<div style="padding:24px;background:#173551;color:#fff;border-radius:8px"><h1 style="font-size:24px;margin:0">Salesforce Automation Framework</h1><p style="margin:8px 0">Automated Test Execution Report</p><div style="font-size:13px">GitHub Actions · Playwright · ' + e(r.environment) + '</div></div>' +
'<h2 style="font-size:19px">Execution Summary</h2><p>Overall status: <strong style="color:' + r.statusColor + '">' + e(r.status) + '</strong></p>' +
'<table width="100%" style="border-collapse:collapse"><tr>' + metrics.map(([l,v,c]) => '<td style="background:#f1f5f9;border:3px solid white;padding:10px;text-align:center"><div style="font-size:12px">' + l + '</div><div style="font-size:25px;font-weight:bold;color:' + c + '">' + display(v) + '</div></td>').join('') + '</tr></table>' +
'<p><strong>Pass percentage: ' + r.passPercentage + '</strong> <span style="font-size:12px;color:#64748b">(expected outcomes / total, including skipped and flaky)</span></p>' +
'<h2 style="font-size:19px">Execution Details</h2><table width="100%" style="border-collapse:collapse">' + detailRows + '</table>' +
'<h2 style="font-size:19px">Detailed Test Results</h2><table width="100%" style="border-collapse:collapse"><tr>' + ['Test case','Project','Status','Duration','Retries'].map(th).join('') + '</tr>' + (rows || '<tr><td colspan="5" style="padding:12px">No test results available.</td></tr>') + '</table>' +
(r.rows.length > maxRows ? '<p>Showing the first ' + maxRows + ' results. Use the full CSV or interactive report for all results.</p>' : '') +
'<h2 style="font-size:19px">Report Downloads</h2><p>' + (reportLinks || 'Reports can be opened from the local portal folder.') + '</p>' +
(base ? '<p>The hosted portal shows the latest published execution. Use the run-specific GitHub link for this exact execution.</p>' : (mode === 'email' ? '<p>Online portal is unavailable for this run. Download its report-portal artifact and serve it locally.</p>' : '<p>Use the report portal homepage or this execution’s artifacts to access complete reports.</p>')) +
(mode === 'email' ? '<p><strong>Attachments:</strong> ' + (attached.length ? attached.map(e).join(', ') : 'None available for this message; use the artifact link.') + '.</p><p style="font-size:12px">Full interactive evidence, including external screenshots and traces, is available in the portal or complete artifacts. HTML mail attachments may be rejected by your provider.</p>' : '') +
'<hr style="border:0;border-top:1px solid #e2e8f0"><p style="color:#64748b;font-size:12px">Automatically generated by Salesforce Automation Framework.</p></div></body></html>';
const file = path.join(reportDir, 'email-report.html');
fs.writeFileSync(file, html);
output('subject', 'Salesforce Automation | ' + r.status + ' | Run #' + r.runNumber + ' | ' + (r.available ? r.passed + '/' + r.total + ' Passed' : 'No test results'));
console.log('HTML generated:', file, r.status);
