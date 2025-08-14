#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const dir = path.join(process.cwd(), 'prompts');

if (!fs.existsSync(dir)) {
  console.error('No prompts/ directory found');
  process.exit(1);
}

const files = fs.readdirSync(dir).filter(f => f.endsWith('.json'));
let bad = 0;

for (const f of files) {
  try {
    JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
    console.log('✓', f);
  } catch (e) {
    bad++; console.error('✗', f, e.message);
  }
}

if (bad) {
  console.error(`Validation failed: ${bad} invalid file(s).`);
  process.exit(1);
} else {
  console.log('All prompt files are valid JSON.');
}
