import fs from 'fs';

const origPath = 'C:/Users/thels/Documents/GitHub/kasir-angkringan-AmanLahLek/original_index.html';
const stylePath = 'C:/Users/thels/Documents/GitHub/kasir-angkringan-AmanLahLek/assets/style.css';
const indexPath = 'C:/Users/thels/Documents/GitHub/kasir-angkringan-AmanLahLek/index.html';

if (!fs.existsSync(origPath)) {
  console.log('original_index.html not found');
  process.exit(1);
}

const origContent = fs.readFileSync(origPath, 'utf8');
const match = origContent.match(/<style id="amanlahlek-unified-style">([\s\S]*?)<\/style>/);

if (match) {
  const fullCss = match[1];
  fs.writeFileSync(stylePath, fullCss, 'utf8');
  console.log(`CSS extracted successfully! Total CSS size: ${fullCss.length} characters.`);

  // Make sure index.html links to assets/style.css and doesn't have broken tags
  let indexContent = fs.readFileSync(indexPath, 'utf8');
  
  // Remove any leftover inline style if still present
  indexContent = indexContent.replace(/<style id="amanlahlek-unified-style">[\s\S]*?<\/style>/g, '');
  
  // Fix any font tag syntax if duplicated or corrupted
  indexContent = indexContent.replace(/stylesheet""/g, 'stylesheet"');
  
  // Ensure link rel="stylesheet" href="assets/style.css" is present in head
  if (!indexContent.includes('href="assets/style.css"')) {
    indexContent = indexContent.replace('</head>', '  <link rel="stylesheet" href="assets/style.css">\n</head>');
  }

  fs.writeFileSync(indexPath, indexContent, 'utf8');
  console.log('index.html updated successfully!');
} else {
  console.log('Could not find style tag in original_index.html');
}

// Clean up temp file
fs.unlinkSync(origPath);
