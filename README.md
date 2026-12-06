# Playwright E2E & API Automation Framework

End-to-end UI and API test automation framework built with **Playwright (JavaScript)** using the **Page Object Model (POM)**, reusable fixtures, session persistence (`storageState`), network mocking, GitHub Actions CI/CD, and PR-based AI self-healing workflows.

## Architecture Overview

- `pages/` — Page Object Model classes encapsulating locators and page actions
- `fixtures/` — Custom Playwright test fixtures (`baseTest.js`)
- `data/` — Externalized JSON test data for data-driven and E2E scenarios
- `api/` — API client helpers for hybrid API + UI testing
- `utils/` — Resilient locator helpers and diagnostics
- `tests/` — Auth setup (`auth.setup.js`), E2E specs, negative tests, network/dialog/file specs, and hybrid API-UI tests
- `.github/workflows/` — Automated CI execution and PR-only healing suggestion workflows

## Setup & Execution

1. Install dependencies:
   ```bash
   npm ci
   npx playwright install chromium