const fs=require('fs');
const html=fs.readFileSync(__dirname+'/../index.html','utf8');
const src=html.match(/<script id="core-src" type="text\/plain">([\s\S]*?)<\/script>/)[1];
const core=new Function(src+';return {makeGrid,solve,validate,generate,hashStr}')();
const cfgs={mini:{W:5,H:5,keep:.7,fill:.62},easy:{W:6,H:6,keep:.65,fill:.62},medium:{W:8,H:8,keep:.38,fill:.6},hard:{W:10,H:10,keep:0,fill:.58}};
for(const [k,c] of Object.entries(cfgs)){
  const times=[];let fail=0,clues=[];
  for(let s=1;s<=4;s++){
    const t=Date.now();
    const pz=core.generate({...c,seed:core.hashStr('t'+k+s)});
    times.push(Date.now()-t);
    if(!pz){fail++;continue}
    const P=core.makeGrid(pz.W,pz.H);
    const v=core.validate(P,Uint8Array.from(pz.sol),Uint8Array.from(pz.ct),Uint8Array.from(pz.cn));
    const r=core.solve(P,Uint8Array.from(pz.ct),Uint8Array.from(pz.cn),2,5e6);
    const same=r.first&&r.first.every((x,i)=>x===pz.sol[i]);
    clues.push(pz.ct.filter(x=>x).length);
    if(!v.ok||r.count!==1||!same)console.log('BAD',k,s,v.ok,r.count,same);
  }
  console.log(k,'ms',times.join(','),'fail',fail,'clues',clues.join(','));
}
