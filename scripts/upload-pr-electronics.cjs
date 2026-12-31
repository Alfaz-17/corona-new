const fs = require('node:fs');
const path = require('node:path');
const { promisify } = require('node:util');
const execFile = promisify(require('node:child_process').execFile);
const products = require('../lib/pr-electronics-products.json');
const cachePath = path.join(__dirname, '../lib/pr-electronics-cloud-images.json');
const cache = fs.existsSync(cachePath) ? JSON.parse(fs.readFileSync(cachePath, 'utf8')) : {};
async function upload(url) {
  if (cache[url]) return;
  const file = path.join(process.cwd(), 'public', url);
  const { stdout } = await execFile('curl.exe', ['--silent', '--show-error', '--max-time', '45',
    '--retry', '3', '--retry-all-errors', '-F', 'file=@' + file,
    '-F', 'upload_preset=corona', '-F', 'folder=corona-marine/pr-electronics',
    'https://api.cloudinary.com/v1_1/dljbyn2lk/image/upload']);
  const result = JSON.parse(stdout);
  if (!result.secure_url) throw new Error(result.error?.message || 'Upload failed');
  cache[url] = result.secure_url;
  fs.writeFileSync(cachePath, JSON.stringify(cache, null, 2));
}
async function main() {
 const urls = [...new Set(products.flatMap(p => p.images))];
 let next = 0;
 await Promise.all(Array.from({length:5}, async () => {
  while (next < urls.length) {
   const url = urls[next++];
   await upload(url);
  }
 }));
 console.log('Cloud images ready:', Object.keys(cache).length);
}
main().catch(e => {console.error(e.message);process.exitCode=1});
