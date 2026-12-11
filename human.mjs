// Prepares the CC0 MakeHuman base mesh: adult, posed, subdivided -> human.json.  usage: node human.mjs <mh dir>
import fs from 'fs';const D=process.argv[2]+'/',V=[],gr={};let g='';
for(const l of fs.readFileSync(D+'base.obj','utf8').split('\n')){if(l.startsWith('v '))V.push(l.slice(2).trim().split(/\s+/).map(Number));else if(l.startsWith('g '))g=l.slice(2).trim();else if(l.startsWith('f '))(gr[g]??=[]).push(l.slice(2).trim().split(/\s+/).map(s=>+s.split('/')[0]-1));}
const tgt=f=>{for(const l of fs.readFileSync(D+f,'utf8').split('\n')){if(!l.trim()||l[0]=='#')continue;const[i,x,y,z]=l.trim().split(/\s+/).map(Number);V[i][0]+=x;V[i][1]+=y;V[i][2]+=z}};
tgt('caucasian-male-young.target');
const sk=JSON.parse(fs.readFileSync(D+'default.mhskel')),wt=JSON.parse(fs.readFileSync(D+'default_weights.mhw')).weights;
const jt=n=>{const a=sk.joints[n+'____head'];return[0,1,2].map(k=>a.reduce((s,i)=>s+V[i][k],0)/a.length)};
const desc=b=>{const o=new Set([b]);let ch=1;while(ch){ch=0;for(const k in sk.bones)if(!o.has(k)&&o.has(sk.bones[k].parent)){o.add(k);ch=1}}return o};
// the suit/hair helper shells follow the body, so nearest-body weights are used where a vertex has none
const W=n=>{const a=new Float64Array(V.length),tot=new Float64Array(V.length),d=desc(n);for(const b in wt)for(const[i,w]of wt[b]){tot[i]+=w;if(d.has(b))a[i]+=w}return a.map((x,i)=>tot[i]?x/tot[i]:-1)};
const bodyV=[...new Set(gr.body.flat())];const near={};
function rot(P,bone,ax,deg){const w=W(bone),j=J[bone],c=deg*Math.PI/180;const[a,b]={x:[1,2],z:[0,1],y:[2,0]}[ax];
 const R=p=>{const q=[...p],u=p[a]-j[a],v=p[b]-j[b];q[a]=j[a]+u*Math.cos(c)-v*Math.sin(c);q[b]=j[b]+u*Math.sin(c)+v*Math.cos(c);return q};
 for(let i=0;i<P.length;i++){let x=w[i];if(x<0){if(near[i]==null){let bd=1e9;for(const k of bodyV){const d=(V[k][0]-V[i][0])**2+(V[k][1]-V[i][1])**2+(V[k][2]-V[i][2])**2;if(d<bd){bd=d;near[i]=k}}}x=Math.max(0,w[near[i]])}
  if(x>1e-4){const q=R(P[i]);for(let k=0;k<3;k++)P[i][k]+=(q[k]-P[i][k])*x}}}
const J={};for(const b of['upperarm01.L','upperarm01.R','lowerarm01.L','lowerarm01.R','upperleg01.L','upperleg01.R','lowerleg01.L','lowerleg01.R'])J[b]=jt(b);
function cc(P,F){const E=new Map(),n=P.length,fp=F.map(f=>[0,1,2].map(k=>f.reduce((s,i)=>s+P[i][k],0)/f.length)),vf=Array.from({length:n},()=>[]),ve=Array.from({length:n},()=>[]);
 F.forEach((f,fi)=>f.forEach((a,i)=>{const b=f[(i+1)%f.length],k=a<b?a+'_'+b:b+'_'+a;if(!E.has(k))E.set(k,{a,b,f:[]});E.get(k).f.push(fi);vf[a].push(fi)}));for(const e of E.values()){ve[e.a].push(e);ve[e.b].push(e)}
 const mid=e=>[0,1,2].map(k=>(P[e.a][k]+P[e.b][k])/2);const Q=P.map((p,i)=>{const es=ve[i];if(!es.length)return[...p];const bd=es.filter(e=>e.f.length<2);if(bd.length)return bd.length==2?[0,1,2].map(k=>p[k]*.75+bd.reduce((s,e)=>s+P[e.a==i?e.b:e.a][k],0)*.125):[...p];
  const m=es.length;return[0,1,2].map(k=>{const f=vf[i].reduce((s,x)=>s+fp[x][k],0)/vf[i].length,r=es.reduce((s,e)=>s+mid(e)[k],0)/m;return(f+2*r+(m-3)*p[k])/m})});
 const f0=Q.length;Q.push(...fp);for(const e of E.values()){e.i=Q.length;const m=mid(e);Q.push(e.f.length==2?[0,1,2].map(k=>(P[e.a][k]+P[e.b][k]+fp[e.f[0]][k]+fp[e.f[1]][k])/4):m)}
 const G=[];F.forEach((f,fi)=>f.forEach((a,i)=>{const b=f[(i+1)%f.length],z=f[(i+f.length-1)%f.length],ek=(x,y)=>E.get(x<y?x+'_'+y:y+'_'+x).i;G.push([a,ek(a,b),f0+fi,ek(z,a)])}));return[Q,G]}
let eye0;
function out(P,subs){let y0=1e9;for(const i of bodyV)y0=Math.min(y0,P[i][1]);const r={};
 for(const[n,key]of[['body','body'],['helper-tights','suit'],['eyes','eyes']]){let F=n=='eyes'?[...gr['helper-l-eye'],...gr['helper-r-eye']]:gr[n],Q=P;
  const used=[...new Set(F.flat())],mp=new Map(used.map((v,i)=>[v,i]));Q=used.map(v=>[...P[v]]);F=F.map(f=>f.map(v=>mp.get(v)));
  for(let s=0;s<subs;s++)[Q,F]=cc(Q,F);const q2=[];F.forEach(f=>f.forEach((a,i)=>{const b=f[(i+1)%f.length];if(a<b)q2.push(a,b)}));
  r[key]={p:Q.flatMap(p=>[p[0],p[1]-y0,p[2]].map(x=>+(x/10).toFixed(5))),i:F.flatMap(f=>f.length==4?[f[0],f[1],f[2],f[0],f[2],f[3]]:f)}}
 return r}
const cp=()=>V.map(p=>[...p]);
const A=cp();rot(A,'upperarm01.L','z',-22);rot(A,'upperarm01.R','z',22);rot(A,'upperleg01.L','z',-5);rot(A,'upperleg01.R','z',5);
const S=cp();rot(S,'upperleg01.L','z',-5);rot(S,'upperleg01.R','z',5);rot(S,'upperarm01.L','z',-36);rot(S,'upperarm01.R','z',36);
const K=cp();rot(K,'upperarm01.L','z',-36);rot(K,'upperarm01.R','z',36);rot(K,'upperarm01.L','x',-20);rot(K,'upperarm01.R','x',20);rot(K,'lowerleg01.L','x',14);rot(K,'lowerleg01.R','x',30);rot(K,'upperleg01.L','x',-24);rot(K,'upperleg01.R','x',14);
const o={twin:out(A,1),stand:out(S,0),walk:out(K,0)};
const b=i=>{let m=[1e9,1e9,1e9],M=[-1e9,-1e9,-1e9];for(let k=0;k<i.length;k++){m[k%3]=Math.min(m[k%3],i[k]);M[k%3]=Math.max(M[k%3],i[k])}return[m,M]};
for(const k in o)for(const l in o[k])console.log(k,l,o[k][l].i.length/3,JSON.stringify(b(o[k][l].p)));
fs.writeFileSync('human.json',JSON.stringify(o));
