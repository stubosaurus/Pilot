// APUSH status: guide drafts per topic, data counts. node tools/apush-status.js
const fs=require('fs'),vm=require('vm'),p=require('path'),r=p.join(__dirname,'..');
const ctx={window:{},console};ctx.window=ctx;vm.createContext(ctx);
const load=f=>{try{vm.runInContext(fs.readFileSync(p.join(r,f),'utf8'),ctx)}catch(e){console.log('ERR',f,e.message)}};
load('js/data/apush/core.js');
const H=ctx.HIST||ctx.window.HIST;
for(let u=1;u<=9;u++)['evidence','mcq','frq'].forEach(k=>load(`js/data/apush/u${u}-${k}.js`));
const T=H.TOPICS;let out=[];
for(let u=1;u<=9;u++){
  const f=p.join(r,'docs/apush-drafts',`u${u}.md`),md=fs.existsSync(f)?fs.readFileSync(f,'utf8'):'';
  const heads=[...md.matchAll(/^## (\d+\.\d+)/gm)].map(m=>m[1]);
  const want=Object.keys(T).filter(k=>k.startsWith(u+'.'));
  const miss=want.filter(k=>!heads.includes(k));
  out.push(`U${u} guide ${want.length-miss.length}/${want.length}${miss.length?' missing '+miss.join(','):''} words ${md.split(/\s+/).length}`);
}
console.log(out.join('\n'));
console.log(Object.keys(H).filter(k=>Array.isArray(H[k])).map(k=>k+':'+H[k].length).join(' '));
