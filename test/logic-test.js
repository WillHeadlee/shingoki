const fs=require('fs');
const html=fs.readFileSync(__dirname+'/../index.html','utf8');
const src=html.match(/<script id="core-src" type="text\/plain">([\s\S]*?)<\/script>/)[1];
const core=new Function(src+';return {makeGrid,solve,validate,generate,hashStr,solveLogic}')();
const cfgs={
  easy:{W:6,H:6,keep:.65,fill:.62,level:1},
  medium:{W:8,H:8,keep:.38,fill:.6,level:2,probes:4},
  hard:{W:10,H:10,keep:0,fill:.58,level:2}
};
const only=process.argv[3],N=+process.argv[2]||10;
for(const [k,c] of Object.entries(cfgs)){
  if(only&&only!==k)continue;
  let ok=0,multi=0,guess=0,fail=0;const ms=[],cl=[],pr=[];
  for(let s=1;s<=N;s++){
    const t=Date.now();
    const pz=core.generate({...c,seed:core.hashStr('v2'+k+s)});
    ms.push(Date.now()-t);
    if(!pz){fail++;continue}
    const P=core.makeGrid(pz.W,pz.H),ct=Uint8Array.from(pz.ct),cn=Uint8Array.from(pz.cn);
    const r=core.solveLogic(P,ct,cn,c.level);
    const ex=core.solve(P,ct,cn,2,5e6);
    if(r.status==='solved'&&r.edges.every((v,i)=>v===pz.sol[i]))ok++;else guess++;
    if(ex.count!==1)multi++;
    cl.push(pz.ct.filter(x=>x).length);pr.push(pz.probes);
  }
  console.log(k,'| puzzles',N,'| logic-solved & matches:',ok,'| not logic-solvable:',guess,'| not unique (exhaustive):',multi,'| gen failures:',fail,'\n   clues',cl.join(','),'| probes',pr.join(','),'| gen ms max',Math.max(...ms),'avg',Math.round(ms.reduce((a,b)=>a+b,0)/ms.length));
}
