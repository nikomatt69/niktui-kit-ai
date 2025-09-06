#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const outDir = path.resolve(__dirname, '..', 'dist');

if (fs.existsSync(outDir)) {
  const rimraf = (p) => {
    if (!fs.existsSync(p)) return;
    for (const entry of fs.readdirSync(p)) {
      const full = path.join(p, entry);
      const stat = fs.lstatSync(full);
      if (stat.isDirectory() && !stat.isSymbolicLink()) rimraf(full);
      else fs.unlinkSync(full);
    }
    fs.rmdirSync(p);
  };
  rimraf(outDir);
  console.log('[sdk] Cleaned:', outDir);
}

