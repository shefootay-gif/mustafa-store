import fs from 'fs';
import path from 'path';

const pagesDir = path.resolve('./src/pages');
const adminDir = path.resolve('./src/pages/admin');

async function checkDir(dir: string) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    if (file.endsWith('.tsx')) {
      const filePath = path.join(dir, file);
      try {
        const mod = await import(`file://${filePath}`);
        if (typeof mod.default !== 'function') {
          console.error(`ERROR: ${filePath} has invalid default export:`, mod.default);
        } else {
          console.log(`OK: ${filePath}`);
        }
      } catch (e) {
        // SyntaxError from jsx in node
        console.error(`Cannot import ${filePath}:`, e.message);
      }
    }
  }
}

async function run() {
  await checkDir(pagesDir);
  await checkDir(adminDir);
}
run();
