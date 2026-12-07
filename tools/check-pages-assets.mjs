import fs from 'node:fs';
import path from 'node:path';

// Cloudflare Pages rejects individual static assets larger than 25 MiB.
const limit = 25 * 1024 * 1024;
const oversized = [];
const pdfs = [];
function inspect(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) inspect(file);
    else {
      if (fs.statSync(file).size > limit) oversized.push(file);
      if (path.extname(file).toLowerCase() === '.pdf') pdfs.push(file);
    }
  }
}
inspect('dist');
if (pdfs.length) {
  console.error(`Source PDFs must not be deployed:\n${pdfs.join('\n')}`);
  process.exitCode = 1;
}
if (oversized.length) {
  console.error(`Static assets exceed the Cloudflare Pages limit of 25 MiB:\n${oversized.join('\n')}`);
  process.exitCode = 1;
} else if (!pdfs.length) {
  console.log('Static asset check passed: no PDFs and every file is within the 25 MiB Pages limit.');
}
