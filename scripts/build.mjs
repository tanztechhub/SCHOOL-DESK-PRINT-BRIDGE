import {mkdir,copyFile} from 'node:fs/promises';
await mkdir('dist',{recursive:true});await copyFile('src/index.js','dist/index.js');console.log('Scaffold copied to dist; no printing service is implemented.');
