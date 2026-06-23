import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import AdmZip from 'adm-zip';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rootDir = path.join(__dirname, '..');
const outputDir = path.join(rootDir, 'exports');
const outputPath = path.join(outputDir, 'alyousef-ecommerce-template.zip');

const ignoreList = [
  'node_modules',
  'dist',
  '.git',
  '.env',
  '.DS_Store',
  'exports',
  'alyousef-ecommerce-template.zip'
];

function isIgnored(filePath) {
  return ignoreList.some(ignore => filePath.includes(ignore));
}

async function exportTemplate() {
  console.log('📦 Starting Template Export Process...');

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  console.log('⏳ Zipping files... this may take a moment.');
  
  const zip = new AdmZip();
  
  function addDirectory(dirPath, zipPath) {
    const files = fs.readdirSync(dirPath);
    for (const file of files) {
      const fullPath = path.join(dirPath, file);
      const relativePath = path.join(zipPath, file);
      
      if (isIgnored(relativePath)) continue;

      if (fs.statSync(fullPath).isDirectory()) {
        addDirectory(fullPath, relativePath);
      } else {
        zip.addLocalFile(fullPath, zipPath);
      }
    }
  }

  addDirectory(rootDir, '');
  
  zip.writeZip(outputPath);
  
  console.log(`✅ Template Export Complete!`);
  console.log(`💾 Saved to: ${outputPath}`);
  console.log(`\n🎉 You can now use this ZIP file to deploy a fresh instance of the AL-YOUSEF E-commerce Template.`);
}

exportTemplate().catch(console.error);
