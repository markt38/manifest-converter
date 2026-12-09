import {mkdir,copyFile,writeFile,stat} from 'node:fs/promises';
await mkdir('dist/vendor',{recursive:true});
for(const f of ['index.html','manifest.webmanifest','service-worker.js'])await copyFile(f,'dist/'+f);
for(const f of ['pdf','pdf.worker']){await copyFile('node_modules/pdfjs-dist/legacy/build/'+f+'.mjs','dist/vendor/'+f+'.js');await copyFile('dist/vendor/'+f+'.js','dist/vendor/'+f+'.mjs');if(!(await stat('dist/vendor/'+f+'.js')).size)throw Error('Missing PDF dependency');}
await copyFile('node_modules/pdfjs-dist/LICENSE','dist/vendor/LICENSE');
await writeFile('dist/_headers','/vendor/*\n  Cache-Control: public, max-age=86400\n  X-Content-Type-Options: nosniff\n/service-worker.js\n  Cache-Control: no-cache\n/index.html\n  Cache-Control: no-cache\n');
console.log('Static deployment ready in dist');
await import('./build-offline.mjs');
