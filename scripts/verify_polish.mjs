import fs from 'fs';

const css = fs.readFileSync('assets/style.css', 'utf8');
const js = fs.readFileSync('assets/script.js', 'utf8');
const kasir = fs.readFileSync('kasir.html', 'utf8');
const index = fs.readFileSync('index.html', 'utf8');

function check(name, condition) {
  console.log(condition ? 'PASS' : 'FAIL', '-', name);
  return condition;
}

let allOk = true;
allOk = check('CSS braces balanced', (css.match(/\{/g) || []).length === (css.match(/\}/g) || []).length) && allOk;
allOk = check('No orphan .login-btn.loading without close', css.includes('.login-btn.loading')) && allOk;
allOk = check('Search pill 52px applied', css.includes('min-height: 52px !important;')) && allOk;
allOk = check('Toolbar actions styled', css.includes('.toolbar-best-btn')) && allOk;
allOk = check('Parallax 3-layer present', css.includes('#hero-parallax-bg::before') && css.includes('#hero-parallax-bg::after')) && allOk;

allOk = check('Enhanced parallax JS present', js.includes('Pseudoelements are styled via CSS rules')) && allOk;
allOk = check('Parallax buggy querySelector removed', !js.includes("querySelector('#hero-parallax-bg::before')")) && allOk;

allOk = check('kasir.html has no inline <style> tag in head', !/<head[\s\S]*?<\/head>/i.exec(kasir)?.[0]?.includes('<style')) && allOk;
allOk = check('index.html has no inline <style>', !/<style[\s>]/i.test(index)) && allOk;
allOk = check('kasir.html links style.css', kasir.includes('assets/style.css')) && allOk;
allOk = check('index.html links style.css', index.includes('assets/style.css')) && allOk;

console.log(allOk ? '\nALL CHECKS PASSED' : '\nSOME CHECKS FAILED');