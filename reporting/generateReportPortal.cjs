const { fs, path, reportDir, escape: e, readExecution, output } = require('./reportUtils.cjs');
const r = readExecution();
const root = path.resolve('report-portal');
fs.rmSync(root, { recursive: true, force: true });
fs.mkdirSync(root, { recursive: true });

function copyDirectory(source, destination) {
    if (!fs.existsSync(path.join(source, 'index.html'))) return false;
    fs.cpSync(source, path.join(root, destination), { recursive: true });
    return true;
}
function copyFile(source, destination) {
    if (!fs.existsSync(source)) return false;
    const target = path.join(root, destination);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.copyFileSync(source, target);
    return true;
}
const hasAllure = copyDirectory('allure-report', 'allure');
const hasPlaywright = copyDirectory('playwright-report', 'playwright');
const hasSummary = copyFile(path.join(reportDir, 'email-report.html'), 'summary/index.html');
const hasCSV = copyFile(path.join(reportDir, 'Test-Execution-Report.csv'), 'downloads/Test-Execution-Report.csv');
const hasXML = copyFile(path.join(reportDir, 'results.xml'), 'downloads/Test-Execution-Report.xml');

const cards = [
    { name: 'Allure Dashboard', type: 'analytics', icon: '◔', description: 'Execution statistics, test suites, graphs and failures.', url: 'allure/', enabled: hasAllure, action: 'Open report' },
    { name: 'Playwright Report', type: 'browser', icon: '▣', description: 'Browser execution, test steps, screenshots and traces.', url: 'playwright/', enabled: hasPlaywright, action: 'Open report' },
    { name: 'Execution Summary', type: 'summary', icon: '≡', description: 'Management-friendly HTML report with execution status and test details.', url: 'summary/', enabled: hasSummary, action: 'Open report' },
    { name: 'CSV Report', type: 'data', icon: '▤', description: 'Detailed test results for Microsoft Excel and other spreadsheets.', url: 'downloads/Test-Execution-Report.csv', enabled: hasCSV, download: true, action: 'Download CSV' },
    { name: 'JUnit XML', type: 'xml', icon: '〈〉', description: 'Structured execution results for CI/CD and reporting integrations.', url: 'downloads/Test-Execution-Report.xml', enabled: hasXML, download: true, action: 'Download XML' },
    { name: 'GitHub Artifacts', type: 'artifacts', icon: '▧', description: 'Complete interactive reports and raw execution evidence for this run.', url: r.executionUrl ? r.executionUrl + '#artifacts' : '', enabled: Boolean(r.executionUrl), action: 'Open artifacts' }
];
const cardHTML = cards.map(c => '<article class="report-card ' + c.type + '"><div class="card-icon" aria-hidden="true">' + e(c.icon) + '</div><h2>' + e(c.name) + '</h2><p>' + e(c.description) + '</p>' + (c.enabled ? '<a ' + (c.download ? 'download ' : '') + 'href="' + e(c.url) + '">' + e(c.action) + '<span aria-hidden="true"> ↗</span></a>' : '<span class="unavailable">Not available for this run</span>') + '</article>').join('');
const statHTML = [['Total',r.total,'total'],['Passed',r.passed,'pass'],['Failed',r.failed,'fail'],['Skipped',r.skipped,'skip'],['Flaky',r.flaky,'flaky']].map(([l,v,c]) => '<div class="stat ' + c + '"><span>' + l + '</span><strong>' + (r.available ? v : '—') + '</strong></div>').join('');
const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Salesforce Automation Portal</title>
<style>
:root{color-scheme:light;--ink:#142b42;--muted:#50657b;--line:#dce6ef;--paper:#f3f6fa;--navy:#16344f}*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font:15px/1.55 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}a{color:#1759a4;text-decoration:none}a:focus-visible{outline:3px solid #417edf;outline-offset:5px;border-radius:4px}.shell{max-width:1120px;margin:auto;padding:0 27px}.top{background:#fff;border-bottom:1px solid var(--line)}.top .shell{display:flex;align-items:center;justify-content:space-between;gap:15px;padding-top:17px;padding-bottom:17px}.brand{display:flex;align-items:center;gap:10px;font-weight:750;letter-spacing:-.2px}.mark{display:grid;place-items:center;width:35px;height:35px;background:var(--navy);border-radius:9px;color:white;font-weight:800;font-size:18px}.repo{font-size:13px;color:var(--muted);overflow-wrap:anywhere}.hero{background:linear-gradient(115deg,#142e49,#214e72);color:#fff;padding:36px 0 62px}.hero h1{font-size:clamp(27px,4.1vw,42px);line-height:1.13;letter-spacing:-1.3px;margin:0 0 10px}.hero p{margin:0;color:#d4e4f3;font-size:16px}.runbar{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-top:24px}.runbar span{color:#e2edf8}.status{font-weight:750;color:var(--ink);background:white;border-radius:100px;padding:6px 14px;white-space:normal}.status .dot{display:inline-block;border-radius:50%;width:9px;height:9px;margin-right:7px;background:var(--status)}.stats{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:1px;margin-top:-35px;border:1px solid var(--line);background:var(--line);border-radius:12px;overflow:hidden;box-shadow:0 6px 20px #172f4d0c}.stat{background:#fff;padding:21px 20px}.stat span{display:block;color:var(--muted);font-size:13px;font-weight:600}.stat strong{font-size:30px;line-height:1.35;letter-spacing:-.8px}.pass strong{color:#15803d}.fail strong{color:#b91c1c}.skip strong{color:#64748b}.flaky strong{color:#a65b0a}.meta{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:19px 0 24px;color:var(--muted);font-size:13px}.meta strong{color:var(--ink)}.heading{font-size:21px;letter-spacing:-.5px;margin:16px 0}.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}.report-card{background:#fff;border:1px solid var(--line);border-radius:12px;padding:22px;display:flex;flex-direction:column;align-items:flex-start;min-height:225px;box-shadow:0 3px 12px #1b36560a;transition:box-shadow .15s,border-color .15s}.report-card:hover{box-shadow:0 5px 22px #1b365616;border-color:#b9cadd}.card-icon{display:grid;place-items:center;background:#e9f1fa;color:#225c98;width:42px;height:42px;border-radius:10px;font-size:22px;font-weight:700;line-height:1}.analytics .card-icon,.data .card-icon{background:#e7f5ed;color:#167545}.summary .card-icon{background:#f1ecfa;color:#7753a6}.xml .card-icon{background:#fff2dd;color:#985a13}.artifacts .card-icon{background:#eaf0f4;color:#50657b}.report-card h2{font-size:18px;line-height:1.3;margin:15px 0 5px;letter-spacing:-.3px}.report-card p{color:var(--muted);margin:0 0 19px;font-size:14px}.report-card a,.unavailable{margin-top:auto;font-weight:700;font-size:14px}.report-card a span{margin-left:5px}.unavailable{color:#64748b;font-weight:500}.foot{border-top:1px solid var(--line);margin-top:27px;padding:18px 0 32px;font-size:13px;color:var(--muted)}@media(max-width:760px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}.shell{padding-left:18px;padding-right:18px}.stat{padding:14px 10px}.stat strong{font-size:24px}}@media(max-width:460px){.grid{grid-template-columns:1fr}.stats{grid-template-columns:repeat(2,minmax(0,1fr))}.stat:first-child{grid-column:span 2}.top .shell{flex-wrap:wrap}.hero{padding-top:28px}.report-card{min-height:190px}}
</style></head><body>
<header class="top"><div class="shell"><div class="brand"><span class="mark" aria-hidden="true">S</span> Salesforce Automation</div><div class="repo">${e(r.repository)}</div></div></header>
<section class="hero"><div class="shell"><h1>Salesforce Automation Portal</h1><p>Centralized Test Execution &amp; Reporting</p><div class="runbar"><span>Execution #${e(r.runNumber)} · ${e(r.environment)} · ${e(r.branch)} · Attempt ${e(r.runAttempt)}</span><div class="status" style="--status:${r.statusColor}"><i class="dot"></i>${e(r.status)}</div></div></div></section>
<main class="shell"><section class="stats" aria-label="Test execution statistics">${statHTML}</section><div class="meta"><span>Pass percentage: <strong>${e(r.passPercentage)}</strong> · Duration: <strong>${e(r.duration)}</strong></span><span>Execution: ${e(r.date)} IST</span></div><h2 class="heading">Reports</h2><section class="grid" aria-label="Available reports">${cardHTML}</section><footer class="foot">This portal represents the execution shown above. Hosted pages show the latest published run; GitHub Artifacts preserve individual runs for their configured retention period.</footer></main>
</body></html>`;
fs.writeFileSync(path.join(root, 'index.html'), html);
fs.writeFileSync(path.join(root, '.nojekyll'), '');
output('has_allure', hasAllure);
output('has_playwright', hasPlaywright);
output('ready', true);
console.log('Report portal generated:', root);
