import fs from 'fs';

const backupPath = 'C:/Users/thels/Documents/GitHub/kasir-angkringan-AmanLahLek/backup_30f7257.html';
const stylePath = 'C:/Users/thels/Documents/GitHub/kasir-angkringan-AmanLahLek/assets/style.css';
const indexPath = 'C:/Users/thels/Documents/GitHub/kasir-angkringan-AmanLahLek/index.html';

// Read file as buffer/utf8
let content = fs.readFileSync(backupPath);
let str = content.toString('utf8');
if (str.includes('\u0000')) {
  // If utf16le
  str = content.toString('utf16le');
}

console.log('Backup file size:', str.length);

const match = str.match(/<style[^>]*>([\s\S]*?)<\/style>/);
if (match) {
  const fullCss = match[1].trim();
  console.log('Found style content! Length:', fullCss.length);
  
  fs.writeFileSync(stylePath, fullCss, 'utf8');
  console.log('Saved full CSS into assets/style.css!');

  // Now verify index.html
  let indexHtml = fs.readFileSync(indexPath, 'utf8');
  
  // Remove inline style tags from index.html if present
  indexHtml = indexHtml.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '');

  // Fix quote typos if any
  indexHtml = indexHtml.replace(/stylesheet""/g, 'stylesheet"');
  
  // Make sure assets/style.css link exists in <head>
  if (!indexHtml.includes('assets/style.css')) {
    indexHtml = indexHtml.replace('</head>', '  <link rel="stylesheet" href="assets/style.css">\n</head>');
  }

  fs.writeFileSync(indexPath, indexHtml, 'utf8');
  console.log('index.html updated successfully with assets/style.css link!');
} else {
  console.log('Style tag not found in backup file.');
}

if (fs.existsSync(backupPath)) {
  fs.unlinkSync(backupPath);
}
