import fs from 'fs';

const htmlPath = 'C:/Users/thels/Documents/GitHub/kasir-angkringan-AmanLahLek/index.html';
const htmlContent = fs.readFileSync(htmlPath, 'utf8');

// Menghapus blok <style id="amanlahlek-unified-style"> ... </style>
const cleanedContent = htmlContent.replace(/<style id="amanlahlek-unified-style">[\s\S]*?<\/style>/, '');

fs.writeFileSync(htmlPath, cleanedContent, 'utf8');
console.log('File index.html telah dibersihkan!');
