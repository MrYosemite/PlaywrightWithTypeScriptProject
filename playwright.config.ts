import { defineConfig, devices } from '@playwright/test'
import { existsSync } from 'node:fs'
import { loadEnvFile } from 'node:process'

if (existsSync('.env')) {
    loadEnvFile('.env')
}

export default defineConfig({
    testDir: './tests',
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    workers: process.env.CI ? 1 : undefined,
    reporter: 'html',
    use: {
        baseURL: process.env.SHOPLAB_BASE_URL ?? 'http://localhost:3000',
        trace: 'on-first-retry',
    },

    projects: [
        {
            name: 'api',
            testMatch: '**/api/**/*.spec.ts',
        },

        {
            name: 'chromium',
            testIgnore: '**/api/**',
            use: { ...devices['Desktop Chrome'] },
        },

        {
            name: 'firefox',
            testIgnore: '**/api/**',
            use: { ...devices['Desktop Firefox'] },
        },

        {
            name: 'webkit',
            testIgnore: '**/api/**',
            use: { ...devices['Desktop Safari'] },
        },
    ],
})
