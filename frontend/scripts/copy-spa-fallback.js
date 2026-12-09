const fs = require('fs');
const path = require('path');

const indexPath = path.join(__dirname, '..', 'build', 'index.html');
const fallbackPath = path.join(__dirname, '..', 'build', '404.html');

fs.copyFileSync(indexPath, fallbackPath);
