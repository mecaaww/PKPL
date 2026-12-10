import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'cypress';

const evidence = resolve(process.env.MODUL5_EVIDENCE_DIR ?? 'storage/app/modul5/evidence');

export default defineConfig({
    video: true,
    screenshotOnRunFailure: true,
    trashAssetsBeforeRuns: false,
    screenshotsFolder: resolve(evidence, 'screenshots'),
    videosFolder: resolve(evidence, 'videos'),
    viewportWidth: 1280,
    viewportHeight: 800,
    e2e: {
        baseUrl: 'http://127.0.0.1:8765',
        supportFile: 'cypress/support/e2e.js',
        specPattern: 'cypress/e2e/**/*.cy.js',
        setupNodeEvents(on, config) {
            if (new URL(config.baseUrl).hostname !== '127.0.0.1') {
                throw new Error('Gunakan server WebApotek uji pada 127.0.0.1.');
            }

            on('after:run', (results) => {
                const tests = results.runs?.flatMap((run) => run.tests.map((test) => ({
                    id: test.title.at(-1).split(' ')[0],
                    title: test.title.at(-1),
                    state: test.state,
                    durationMs: test.duration,
                    error: test.displayError ?? null,
                })));

                mkdirSync(evidence, { recursive: true });
                writeFileSync(resolve(evidence, 'hasil-cypress.json'), JSON.stringify({
                    startedAt: results.startedTestsAt,
                    endedAt: results.endedTestsAt,
                    browser: `${results.browserName} ${results.browserVersion}`,
                    cypress: results.cypressVersion,
                    tests: results.totalTests,
                    passed: results.totalPassed,
                    failed: results.totalFailed,
                    durationMs: results.totalDuration,
                    cases: tests,
                    runError: results.message,
                }, null, 2));
            });
        },
    },
});
