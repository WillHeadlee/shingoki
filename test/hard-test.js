const fs=require('fs');
const html=fs.readFileSync(__dirname+'/../index.html','utf8');
const src=html.match(/<script id="core-src" type="text\/plain">([\s\S]*?)<\/script>/)[1];
const core=new Function(src+';return {makeGrid,solve,validate,generate,hashStr}')();
let max=0,bad=0;const ts=[];
for(let s=1;s<=15;s++){
  const t=Date.now();
  const pz=core.generate({W:10,H:10,keep:0,fill:.58,seed:core.hashStr('h'+s)});
  const dt=Date.now()-t;ts.push(dt);max=Math.max(max,dt);
  if(!pz){bad++;continue}
  const P=core.makeGrid(10,10);
  const r=core.solve(P,Uint8Array.from(pz.ct),Uint8Array.from(pz.cn),2,5e6);
  if(r.count!==1)bad++;
}
console.log('hard ms',ts.join(','),'max',max,'bad',bad);
