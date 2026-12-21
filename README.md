## Self-Healing Locators & Safe AI Healing PR Workflow

This framework includes a resilient locator fallback helper and a guarded GitHub Actions workflow for proposing healing updates via Pull Requests.

### 1. Self-Healing Locator Utility (`utils/selfHealingLocator.js`)
The `findWithFallback` helper resolves elements in order to reduce flakiness from minor UI/selector changes:
- Attempts the **primary locator** first (`waitFor({ state: 'visible', timeout: 2500 })`).
- If the primary locator fails, sequentially tries the configured **fallback locators**.
- Logs a warning (`[Self-Healing] Primary locator failed; fallback #n succeeded.`) whenever a fallback is used.
- Attaches a healing note to the Playwright test report when `testInfo` is provided.
- Throws an error if none of the candidate locators can be resolved.

### 2. Safe AI Healing PR Suggestion (`.github/workflows/healing-pr-suggestion.yml`)
A manually dispatched workflow (`workflow_dispatch`) that safeguards the `main` branch while preparing isolated Pull Requests for locator/test updates:
- Uses `GITHUB_TOKEN` with `contents: write` and `pull-requests: write` permissions.
- Checks out the repository, installs dependencies (`npm ci` on Node 20), and creates an isolated branch from the provided `branch_name` input.
- **Built-in Safeguard:** Checks `git status --porcelain` before committing. If no uncommitted healing changes are detected, the workflow exits cleanly without pushing to `main` or opening empty PRs.

#### How to Trigger Manually
**Via GitHub UI:**
1. Go to the **Actions** tab → select **Safe AI Healing PR Suggestion**.
2. Click **Run workflow**.
3. Enter the target feature branch name (e.g., `test-heal-locator`) in `branch_name` and click **Run workflow**.

**Via GitHub CLI (`gh`):**
```bash
gh workflow run healing-pr-suggestion.yml -f branch_name=test-heal-locator

# Playwright E2E & API Automation Framework
![Playwright E2E and API Tests](https://github.com/kafianam/playwright-e2e-automation-framework/actions/workflows/playwright.yml/badge.svg)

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