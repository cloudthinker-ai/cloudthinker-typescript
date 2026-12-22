import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const tscBin = resolve(root, 'node_modules/typescript/bin/tsc');

function compile(tsconfig) {
  execFileSync(process.execPath, [tscBin, '--project', tsconfig], {
    cwd: root,
    stdio: 'inherit',
  });
}

compile('tsconfig.build.json');
compile('tsconfig.cjs.json');

mkdirSync(resolve(root, 'dist/esm'), { recursive: true });
mkdirSync(resolve(root, 'dist/cjs'), { recursive: true });
writeFileSync(
  resolve(root, 'dist/esm/package.json'),
  `${JSON.stringify({ type: 'module' }, null, 2)}\n`,
);
writeFileSync(
  resolve(root, 'dist/cjs/package.json'),
  `${JSON.stringify({ type: 'commonjs' }, null, 2)}\n`,
);
