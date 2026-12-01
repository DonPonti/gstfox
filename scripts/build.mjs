import { execSync } from 'node:child_process';

execSync('node scripts/prepare-vendor.mjs', { stdio: 'inherit' });
execSync('npx @11ty/eleventy', {
  stdio: 'inherit',
  env: { ...process.env, ELEVENTY_ENV: 'production' }
});
