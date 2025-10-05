// Simple script to create placeholder favicon files
const fs = require('fs');
const path = require('path');

// Create a simple SVG favicon
const svgFavicon = `<svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="32" height="32" rx="6" fill="#007acc"/>
  <text x="16" y="22" text-anchor="middle" fill="white" font-family="Arial, sans-serif" font-size="14" font-weight="bold">MA</text>
</svg>`;

// Write favicon files
fs.writeFileSync(path.join(__dirname, '../public/favicon.svg'), svgFavicon);

console.log('Favicon files created successfully!');
