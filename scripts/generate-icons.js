const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const svgPath = path.join(__dirname, '../assets/icon.svg');
const pngPath = path.join(__dirname, '../assets/icon.png');

const svgContent = fs.readFileSync(svgPath);

sharp(svgContent)
  .resize(512, 512)
  .png()
  .toFile(pngPath)
  .then(() => {
    console.log('✅ icon.png created successfully!');
  })
  .catch(err => {
    console.error('Error:', err);
  });

