#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const repoRoot = path.resolve(__dirname, '../../..');
const sdkRoot = path.resolve(__dirname, '..');
const outDir = path.join(sdkRoot, 'dist');

const modules = ['core', 'ai', 'agents', 'providers', 'chat-tui', 'ai-elements', 'cli'];

function rimraf(p) {
  if (!fs.existsSync(p)) return;
  for (const entry of fs.readdirSync(p)) {
    const full = path.join(p, entry);
    const stat = fs.lstatSync(full);
    if (stat.isDirectory() && !stat.isSymbolicLink()) rimraf(full);
    else fs.unlinkSync(full);
  }
  fs.rmdirSync(p);
}

function mkdirp(p) {
  fs.mkdirSync(p, { recursive: true });
}

function copyDir(src, dest) {
  mkdirp(dest);
  for (const entry of fs.readdirSync(src)) {
    const s = path.join(src, entry);
    const d = path.join(dest, entry);
    const stat = fs.lstatSync(s);
    if (stat.isDirectory() && !stat.isSymbolicLink()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

function moveDirContents(src, dest) {
  if (!fs.existsSync(src)) return;
  mkdirp(dest);
  for (const entry of fs.readdirSync(src)) {
    const s = path.join(src, entry);
    const d = path.join(dest, entry);
    const stat = fs.lstatSync(s);
    if (stat.isDirectory() && !stat.isSymbolicLink()) {
      copyDir(s, d);
    } else {
      mkdirp(path.dirname(d));
      fs.copyFileSync(s, d);
    }
  }
  // Clean source after copy
  rimraf(src);
}

function rewriteRequires(dir, map) {
  const entries = fs.readdirSync(dir);
  for (const entry of entries) {
    const p = path.join(dir, entry);
    const stat = fs.lstatSync(p);
    if (stat.isDirectory() && !stat.isSymbolicLink()) {
      rewriteRequires(p, map);
    } else if (/\.(m?js|d\.ts)$/.test(entry)) {
      let content = fs.readFileSync(p, 'utf8');
      for (const [from, to] of map) {
        content = content.replace(new RegExp(from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), to);
      }
      fs.writeFileSync(p, content, 'utf8');
    }
  }
}

function ensureExecutable(p) {
  try { fs.chmodSync(p, 0o755); } catch {}
}

function main() {
  // Ensure package builds exist; recommend running root build first
  for (const mod of modules) {
    const built = path.join(repoRoot, 'packages', mod, 'dist');
    if (!fs.existsSync(built)) {
      console.error(`[sdk] Missing build output for ${mod} at ${built}. Run: npm run build:packages`);
      process.exit(1);
    }
  }

  if (fs.existsSync(outDir)) rimraf(outDir);
  mkdirp(outDir);

  for (const mod of modules) {
    const src = path.join(repoRoot, 'packages', mod, 'dist');
    const dest = path.join(outDir, mod);
    copyDir(src, dest);

    // Flatten emitted structure for ai/providers when TypeScript emits nested folders
    // e.g. packages/ai/dist/ai/src -> dist/ai; packages/providers/dist/providers/src -> dist/providers
    try {
      if (mod === 'ai') {
        const nested = path.join(dest, 'ai', 'src');
        if (fs.existsSync(nested)) {
          moveDirContents(nested, dest);
          // remove nested folders and any accidentally bundled core mirror
          rimraf(path.join(dest, 'ai'));
          if (fs.existsSync(path.join(dest, 'core'))) rimraf(path.join(dest, 'core'));
        }
      }
      if (mod === 'providers') {
        const nested = path.join(dest, 'providers', 'src');
        if (fs.existsSync(nested)) {
          moveDirContents(nested, dest);
          rimraf(path.join(dest, 'providers'));
          // also remove mirrored ai/core if present
          if (fs.existsSync(path.join(dest, 'ai'))) rimraf(path.join(dest, 'ai'));
          if (fs.existsSync(path.join(dest, 'core'))) rimraf(path.join(dest, 'core'));
        }
      }
      if (mod === 'chat-tui') {
        const nested = path.join(dest, 'chat-tui', 'src');
        if (fs.existsSync(nested)) {
          moveDirContents(nested, dest);
          rimraf(path.join(dest, 'chat-tui'));
          // prune mirrors
          if (fs.existsSync(path.join(dest, 'ai'))) rimraf(path.join(dest, 'ai'));
          if (fs.existsSync(path.join(dest, 'core'))) rimraf(path.join(dest, 'core'));
          if (fs.existsSync(path.join(dest, 'providers'))) rimraf(path.join(dest, 'providers'));
        }
      }
      if (mod === 'ai-elements') {
        const nested = path.join(dest, 'ai-elements', 'src');
        if (fs.existsSync(nested)) {
          moveDirContents(nested, dest);
          rimraf(path.join(dest, 'ai-elements'));
          // prune mirrors
          if (fs.existsSync(path.join(dest, 'ai'))) rimraf(path.join(dest, 'ai'));
          if (fs.existsSync(path.join(dest, 'core'))) rimraf(path.join(dest, 'core'));
          if (fs.existsSync(path.join(dest, 'providers'))) rimraf(path.join(dest, 'providers'));
        }
      }
    } catch (e) {
      console.warn('[sdk] Flatten step warning for', mod, e?.message || e);
    }
  }

  // Rewrite internal requires to local subfolders
  const rewriteMap = new Map([
    ['@tui-kit-ai/core', '../core'],
    ['@tui-kit-ai/ai', '../ai'],
    ['@tui-kit-ai/agents', '../agents'],
    ['@tui-kit-ai/providers', '../providers'],
    ['@tui-kit-ai/chat-tui', '../chat-tui'],
    ['@tui-kit-ai/ai-elements', '../ai-elements'],
  ]);
  rewriteRequires(outDir, rewriteMap);

  // Ensure CLI is executable
  ensureExecutable(path.join(outDir, 'cli', 'index.js'));

  // Generate top-level aggregator (optional import: @cadcamfun/tui-ai-sdk/all)
  try {
    const indexJs = `// Auto-generated by SDK build\n` +
      `module.exports = {\n` +
      `  ...require('./core'),\n` +
      `  ...require('./ai'),\n` +
      `  ...require('./agents'),\n` +
      `  ...require('./providers'),\n` +
      `  ...require('./chat-tui'),\n` +
      `  ...require('./ai-elements'),\n` +
      `};\n`;
    const indexDts = `// Auto-generated by SDK build\n` +
      `export * from './core';\n` +
      `export * from './ai';\n` +
      `export * from './agents';\n` +
      `export * from './providers';\n` +
      `export * from './chat-tui';\n` +
      `export * from './ai-elements';\n`;
    fs.writeFileSync(path.join(outDir, 'index.js'), indexJs, 'utf8');
    fs.writeFileSync(path.join(outDir, 'index.d.ts'), indexDts, 'utf8');
  } catch (e) {
    console.warn('[sdk] Failed to write aggregator index:', e?.message || e);
  }

  console.log('[sdk] Build completed:', outDir);
}

main();
