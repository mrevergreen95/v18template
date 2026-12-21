#!/usr/bin/env node
/**
 * V18 configurator sync-tool.
 *
 * Usage:
 *   node scripts/sync-configurators.mjs                → check integrity of all configurators
 *   node scripts/sync-configurators.mjs dak            → check only dak
 *   node scripts/sync-configurators.mjs dak --apply    → re-download + restore dak from repo (git pull / tarball)
 *   node scripts/sync-configurators.mjs --apply        → restore ALL configurators
 *
 * Check mode validates:
 *   1. component file exists and contains scoped root [data-configurator="<id>"]
 *   2. all WebP assets exist and are larger than assetMinBytes
 */
import { existsSync, statSync, readFileSync, mkdirSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const manifest = JSON.parse(readFileSync(join(root, 'configurators.manifest.json'), 'utf8'));

const args = process.argv.slice(2);
const apply = args.includes('--apply');
const targets = args.filter((a) => a !== '--apply');
const only = targets.length > 0 ? targets : manifest.configurators.map((c) => c.id);

let failures = 0;

for (const cfg of manifest.configurators) {
  if (!only.includes(cfg.id)) continue;

  const componentPath = join(root, cfg.component);
  const problems = [];

  if (!existsSync(componentPath)) {
    problems.push(`component ontbreekt: ${cfg.component}`);
  } else {
    const src = readFileSync(componentPath, 'utf8');
    if (!src.includes(`data-configurator="${cfg.id}"`)) {
      problems.push(`component mist scoped root [data-configurator="${cfg.id}"]`);
    }
    if (!src.includes(cfg.commitSha)) {
      problems.push(`commit-SHA ${cfg.commitSha} niet gevonden in component (sync-provenantie verdwenen)`);
    }
  }

  for (const asset of cfg.assetFiles) {
    const assetPath = join(root, cfg.assets, asset);
    if (!existsSync(assetPath)) {
      problems.push(`asset ontbreekt: ${cfg.assets}/${asset}`);
      continue;
    }
    const size = statSync(assetPath).size;
    if (size < cfg.assetMinBytes) {
      problems.push(`asset verdacht klein (${size} bytes < ${cfg.assetMinBytes}): ${cfg.assets}/${asset}`);
    }
  }

  if (problems.length === 0) {
    console.log(`✓ ${cfg.id}: OK (component + ${cfg.assetFiles.length} assets geïntegreerd op ${cfg.commitSha.slice(0, 8)})`);
  } else if (!apply) {
    failures += problems.length;
    for (const p of problems) console.error(`✗ ${cfg.id}: ${p}`);
    console.error(`  → herstel met: npm run configurators:sync -- ${cfg.id} --apply`);
  } else {
    console.log(`⟳ ${cfg.id}: herstellen uit ${cfg.repo} @ ${cfg.commitSha.slice(0, 8)}...`);
    // Apply = her-download uit de gepinde repository en zet assets terug.
    const tarball = `/tmp/v18-sync-${cfg.id}.tar.gz`;
    execSync(`rm -f ${tarball} && curl -fsSL ${cfg.repo}/archive/${cfg.commitSha}.tar.gz -o ${tarball} && mkdir -p /tmp/v18-sync-${cfg.id} && tar -xzf ${tarball} -C /tmp/v18-sync-${cfg.id} --strip-components=1`, { stdio: 'inherit' });
    const srcAssets = `/tmp/v18-sync-${cfg.id}/public/configurator`;
    mkdirSync(join(root, cfg.assets), { recursive: true });
    for (const asset of cfg.assetFiles) {
      execSync(`cp ${srcAssets}/${asset} ${join(root, cfg.assets, asset)}`);
    }
    console.log(`✓ ${cfg.id}: assets hersteld. Als de component zelf ontbreekt, herstel die dan uit git/Version History — het script overschrijft code niet.`);
  }
}

if (failures > 0) {
  console.error(`\n${failures} probleem(en) gevonden.`);
  process.exit(1);
}
console.log('\nAlle configurators gecontroleerd.');
