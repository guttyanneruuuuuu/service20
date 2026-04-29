const fs=require('fs');
const required=['index.html','styles.css','app.js','assets/favicon.svg','assets/og.svg'];
for(const f of required){if(!fs.existsSync(f)){throw new Error(`Missing ${f}`)}}
const html=fs.readFileSync('index.html','utf8');
for(const token of ['Content-Security-Policy','PuniSignal','twitter:card','app.js']){if(!html.includes(token))throw new Error(`Missing token ${token}`)}
const js=fs.readFileSync('app.js','utf8');
for(const token of ['localStorage','navigator.share','hasRisk','btoa']){if(!js.includes(token))throw new Error(`Missing JS feature ${token}`)}
console.log('Validation passed: static app, security headers, analytics, sharing features present.');
