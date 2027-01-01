import {build} from 'esbuild';
import {readFileSync,writeFileSync} from 'node:fs';
const code=(await build({entryPoints:['main.js'],bundle:true,minify:true,legalComments:'inline',write:false,loader:{'.glsl':'text','.wav':'base64'}})).outputFiles[0].text;
writeFileSync('index.html',readFileSync('page.html','utf8').replace('<head>',()=>'<head>\n<!-- Three.js\n'+readFileSync('THREE-LICENSE.txt','utf8')+'-->').replace('/* bundle */',()=>code.replace(/<\/script/gi,'<\\/script')));
