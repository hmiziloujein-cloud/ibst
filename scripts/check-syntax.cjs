const fs = require('node:fs');
const path = require('node:path');
const { transform } = require('next/dist/build/swc');

function files(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? files(full) : /\.js$/.test(entry.name) ? [full] : [];
  });
}

async function main() {
  const sources = [...files('app'), ...files('lib')];
  for (const file of sources) {
    await transform(fs.readFileSync(file, 'utf8'), {
      filename: file,
      jsc: { parser: { syntax: 'ecmascript', jsx: true }, transform: { react: { runtime: 'automatic' } } }
    });
  }
  console.log(`Syntaxe vérifiée pour ${sources.length} fichiers JavaScript.`);
}
main().catch(error => { console.error(error); process.exitCode = 1; });
