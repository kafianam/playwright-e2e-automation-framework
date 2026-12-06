export async function findWithFallback(page, primaryLocator, fallbackLocators = [], testInfo = null) {
  const candidates = [primaryLocator, ...fallbackLocators];

  for (let i = 0; i < candidates.length; i += 1) {
    const locator = candidates[i];
    try {
      await locator.waitFor({ state: 'visible', timeout: 2500 });
      if (i > 0) {
        const message = `[Self-Healing] Primary locator failed; fallback #${i} succeeded.`;
        console.warn(message);
        if (testInfo) {
          await testInfo.attach('healing-note.txt', {
            body: message,
            contentType: 'text/plain',
          });
        }
      }
      return locator;
    } catch {
      // Try next candidate locator
    }
  }

  throw new Error('All primary and fallback locators failed to resolve a visible element.');
}