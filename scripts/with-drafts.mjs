// Build the site including draft courses, for review before they go live. Never deploy this build.
import { execSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
execSync('npx astro build', { stdio: 'inherit', env: { ...process.env, SHOW_DRAFTS: '1' } });
// Marker for the checks: a review build may still show [TODO …] text; the live build may not.
writeFileSync('dist/.drafts-build', 'This dist/ was built with drafts. Never deploy it.\n');
