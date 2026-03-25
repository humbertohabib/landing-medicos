import { cpSync, existsSync, mkdirSync } from 'node:fs';

if (!existsSync('dist')) {
  mkdirSync('dist');
}

cpSync('server', 'dist/server', { recursive: true });
