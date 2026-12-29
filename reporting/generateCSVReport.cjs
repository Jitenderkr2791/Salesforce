const { fs, path, reportDir, readExecution } = require('./reportUtils.cjs');
const r = readExecution();
const file = path.join(reportDir, 'Test-Execution-Report.csv');
if (!r.available) {
    fs.rmSync(file, { force: true });
    console.warn('No valid JSON result; CSV not generated.');
    process.exit(0);
}
// Error messages may contain Salesforce record values; opt in only after review.
const includeErrors = process.env.INCLUDE_TEST_ERRORS === 'true';
const headers = ['Test Case ID', 'Test Case Name', 'Browser / Project', 'Status', 'Duration (Seconds)', 'Retries'];
if (includeErrors) headers.push('Error Message');
const rows = [headers];
r.rows.forEach((test, i) => {
    const row = ['TC_' + String(i + 1).padStart(3, '0'), test.title, test.project, test.status, test.duration, test.retries];
    if (includeErrors) row.push(test.error);
    rows.push(row);
});
// Excel-safe CSV: quote every field and neutralize formula prefixes.
const csv = value => {
    let s = String(value ?? '');
    if (/^[\s\uFEFF]*[=+\-@]/.test(s) || /^[\t\r\n]/.test(s)) s = "'" + s;
    return '"' + s.replace(/"/g, '""') + '"';
};
fs.writeFileSync(file, '\uFEFF' + rows.map(row => row.map(csv).join(',')).join('\r\n'), 'utf8');
console.log('CSV generated:', file, '(' + r.rows.length + ' test rows)');
