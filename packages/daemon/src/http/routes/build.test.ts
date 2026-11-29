import { readFileSync } from 'node:fs';
import { afterEach, expect, it, vi } from 'vitest';

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

it('reports the fork version from its workspace manifest by default', async () => {
  vi.stubEnv('APP_VERSION', '');
  const manifestUrl = new URL('../../../../../package.json', import.meta.url);
  const manifest = JSON.parse(readFileSync(manifestUrl, 'utf8')) as { version: string };
  const { BUILD } = await import('./build.js');
  expect(BUILD.version).toBe(manifest.version);
});

it('reports the version and revision explicitly supplied by a packager', async () => {
  vi.stubEnv('APP_VERSION', '2.0.0-rc.1');
  vi.stubEnv('GIT_SHA', 'abcdef1234567890');
  const { BUILD } = await import('./build.js');
  expect(BUILD).toMatchObject({ version: '2.0.0-rc.1', hash: 'abcdef1' });
});
