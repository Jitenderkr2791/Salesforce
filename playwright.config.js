import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'node:path';

dotenv.config({path: path.resolve(process.cwd(), '.env')});

const isCI = !!process.env.CI;
const isHeadless = process.env.HEADLESS === 'true';

// Select browser dynamically from .env
const selectedBrowser = (process.env.BROWSER || 'chrome').toLowerCase();

// Define all supported browsers
const allProjects = [
    {
        name: 'chrome',
        use: {
             browserName: 'chromium',
            channel: 'chrome',
            viewport: null,
            launchOptions: {
                args: ['--start-maximized'],
                slowMo: 1000
            },
        }
    },
    {
        name: 'edge',
        use: {
             browserName: 'chromium',
            channel: 'msedge',
            viewport: null,
            launchOptions: {
                args: ['--start-maximized'],
                slowMo: 1000
            },
            
        }
    },
    {
        name: 'firefox',
        use: {...devices['Desktop Firefox'],}
    },
    {
        name: 'chromium',
        use: {...devices['Desktop Chrome'],
            launchOptions: {
                slowMo: 1000
            }
        }
    },
    {
        name: 'webkit',
        use: {...devices['Desktop Safari'],}
    }
];

// Select browser or run all browsers
const projects = selectedBrowser === 'all'? allProjects : allProjects.filter(project => project.name === selectedBrowser);

if (projects.length === 0) {
    throw new Error(`Invalid BROWSER="${selectedBrowser}". Use chrome, edge, firefox, chromium, webkit or all.`);
}

console.log(`Selected Browser: ${selectedBrowser}`);
console.log( `Executing Projects: ${projects.map(p => p.name).join(', ')}`);

export default defineConfig({
    testDir: './tests',
    outputDir: './test-results',
    timeout: 120000,    //Test timeout
    expect: {           //assertion/expect timout
        timeout: 30000
    },

    fullyParallel: false,
    forbidOnly: isCI,
    retries: isCI ? 2 : 0,
    workers: 1,

    reporter: [
        ['list'],
        ['html', { outputFolder: 'playwright-report', open: 'never' }],
        ['json', {outputFile: 'reports/results.json'}],
        ['junit', { outputFile: 'reports/results.xml' }],
        ['allure-playwright', { resultsDir: 'allure-results', detail: true, suiteTitle: true
        }]
    ],

    use: {
        headless: isCI ? true : isHeadless,
        actionTimeout: 30000,
        navigationTimeout: 120000,
        trace: 'on-first-retry',
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
        slowMo: isHeadless ? 0 : 100
    },
    projects: projects

});