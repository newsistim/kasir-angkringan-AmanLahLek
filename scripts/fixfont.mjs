import fs from 'fs';
const filePath = 'C:/Users/thels/Documents/GitHub/kasir-angkringan-AmanLahLek/index.html';
let content = fs.readFileSync(filePath, 'utf8');
content = content.replace('https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap', 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
fs.writeFileSync(filePath, content, 'utf8');
console.log('Font link updated successfully!');
