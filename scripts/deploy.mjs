// Build the app and publish dist/ to the GitHub Pages repo
// (https://github.com/tienganhhieuhoc/tienganhhieuhoc.github.io).
//
//   yarn deploy            build, copy into ../tienganhhieuhoc.github.io, commit & push
//   yarn deploy --dry-run  build and copy only, no commit / push
//
// The Pages repo path can be overridden with the DEPLOY_DIR env variable.
import { execSync } from 'node:child_process';
import { cpSync, copyFileSync, existsSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');
const deployDir = resolve(process.env.DEPLOY_DIR || resolve(root, '..', 'tienganhhieuhoc.github.io'));
const branch = 'master';
const dryRun = process.argv.includes('--dry-run');

const run = (cmd, cwd = root) => {
  console.log(`\n> ${cmd}  (${cwd})`);
  execSync(cmd, { cwd, stdio: 'inherit' });
};

if (!existsSync(resolve(deployDir, '.git'))) {
  console.error(`Pages repo not found at ${deployDir}\n` +
    `Clone it first: git clone https://github.com/tienganhhieuhoc/tienganhhieuhoc.github.io.git "${deployDir}"`);
  process.exit(1);
}

// 1. Sync the Pages repo with the remote (drops local edits in that repo).
run(`git fetch origin ${branch}`, deployDir);
run(`git reset --hard origin/${branch}`, deployDir);

// 2. Build.
run('npx vite build');
copyFileSync(resolve(dist, 'index.html'), resolve(dist, '404.html'));
writeFileSync(resolve(dist, '.nojekyll'), '');

// 3. Copy dist/ over the Pages repo (files not in dist, e.g. CNAME, are kept).
console.log(`\nCopying ${dist} -> ${deployDir}`);
cpSync(dist, deployDir, { recursive: true, force: true });

if (dryRun) {
  run('git status --short', deployDir);
  console.log('\nDry run: nothing committed or pushed.');
  process.exit(0);
}

// 4. Commit and push.
run('git add -A', deployDir);
const changed = execSync('git status --porcelain', { cwd: deployDir }).toString().trim();
if (!changed) {
  console.log('\nNo changes to deploy.');
  process.exit(0);
}
run('git commit -m "Deploy"', deployDir);
run(`git push origin ${branch}`, deployDir);
console.log('\nDeployed.');
