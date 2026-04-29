const fs=require('fs');
fs.rmSync('dist',{recursive:true,force:true});fs.mkdirSync('dist/assets',{recursive:true});
for(const f of ['index.html','styles.css','app.js'])fs.copyFileSync(f,`dist/${f}`);
for(const f of ['favicon.svg','og.svg'])fs.copyFileSync(`assets/${f}`,`dist/assets/${f}`);
fs.writeFileSync('dist/.nojekyll','');
console.log('Built dist/ for GitHub Pages.');
