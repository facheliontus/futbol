const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const output = path.join(root, 'www');

fs.mkdirSync(output, { recursive: true });

for (const file of ['index.html', 'style.css']) {
  fs.copyFileSync(path.join(root, file), path.join(output, file));
}

for (const directory of ['js', 'assets']) {
  fs.cpSync(path.join(root, directory), path.join(output, directory), { recursive: true });
}

console.log('Mobil uygulama dosyaları www/ klasörüne hazırlandı.');
