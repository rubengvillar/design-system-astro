import { cpSync } from 'fs';
import { join } from 'path';

const entries = [
  { src: 'src/components', dest: 'dist/components' },
  { src: 'src/utils', dest: 'dist/utils' },
  { src: 'src/env.d.ts', dest: 'dist/env.d.ts' }
];

entries.forEach(({ src, dest }) => {
  try {
    cpSync(join(process.cwd(), src), join(process.cwd(), dest), { recursive: true, force: true });
    console.log(`✓ Copied ${src} to ${dest}`);
  } catch (err) {
    console.error(`✗ Failed to copy ${src}:`, err.message);
    process.exit(1);
  }
});
