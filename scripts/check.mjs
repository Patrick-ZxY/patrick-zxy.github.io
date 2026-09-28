import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { newId, snapshot, validateState } from './model.mjs';
import { printHTML } from './print.mjs';
for(const file of ['public/portfolio.js','studio/studio.js','scripts/server.mjs','scripts/build.mjs']){const result=spawnSync(process.execPath,['--check',file],{stdio:'inherit'});assert.equal(result.status,0,`Syntax check: ${file}`)}
const data=JSON.parse(await readFile(new URL('../public/data.json',import.meta.url),'utf8'));
if(!data.unavailable){const v={id:newId(),token:newId(),name:'Test',headline:{zh:'',en:''},itemIds:[data.items[0]?.id].filter(Boolean),status:'draft'};const s={profile:structuredClone(data.profile),items:structuredClone(data.items),versions:[v],resumes:[],sample:true};validateState(s);s.profile.privateNote='DO_NOT_PUBLISH';s.items.forEach(i=>i.privateNote='DO_NOT_PUBLISH');const snap=snapshot(s,v);assert.equal(snap.items.length,v.itemIds.length);assert.ok(!JSON.stringify(snap).includes('DO_NOT_PUBLISH'));s.profile.name.zh='changed';assert.notEqual(snap.profile.name.zh,'changed');s.profile.name.en='';assert.throws(()=>snapshot(s,v),/中英文/);const html=printHTML({profile:data.profile,sample:true,resume:{locale:'zh',role:'<test>',summary:'test',body:'## Experience\nA verified result',jd:'PRIVATE_JD',notes:'PRIVATE_NOTES'}});assert.ok(!html.includes('PRIVATE_JD'));assert.ok(!html.includes('PRIVATE_NOTES'));assert.ok(html.includes('&lt;test&gt;'));assert.ok(html.includes('<h2>Experience</h2>'))}
console.log('Checks passed: JavaScript syntax, explicit public fields, snapshot isolation, bilingual validation, and PDF content boundaries.');
