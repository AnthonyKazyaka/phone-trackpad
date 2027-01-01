// Playwright helpers for browser.test.js.
import { chromium } from 'playwright';

export const launchBrowser = () => chromium.launch();

/** Collects errors the page did not handle. */
export function trackErrors(page) {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  return errors;
}
