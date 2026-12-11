import * as T from 'three';import{setup,accumulate}from'/lib.js';
const W=3840,H=2160,ctx=setup(W,H,0xe9eaeb),{scene}=ctx;
const M={wall:new T.MeshStandardMaterial({roughness:.9}),metal:new T.MeshStandardMaterial({roughness:.5,metalness:.05}),glow:new T.MeshBasicMaterial({}),
 glass:new T.MeshStandardMaterial({roughness:.3,transparent:true,opacity:.2,depthWrite:false}),holo:new T.MeshBasicMaterial({transparent:true,opacity:.45,depthWrite:false})};
const G={b:new T.BoxGeometry(1,1,1),c:new T.CylinderGeometry(.5,.5,1,40),s:new T.SphereGeometry(.5,24,16)},L={};
let sd=11;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;
const put=(g,m,x,y,z,w,h,d,c,ry=0)=>(L[g+m]??=[]).push([x,y,z,w,h,d,c,ry]);           // centre x,z ; y = base
const box=(x,y,z,w,h,d,c=0xf4f4f2,m='wall',ry=0)=>put('b',m,x,y,z,w,h,d,c,ry),cyl=(x,y,z,r,h,c,m='wall')=>put('c',m,x,y,z,r*2,h,r*2,c),sph=(x,y,z,r,c,m='wall')=>put('s',m,x,y,z,r*2,r*2,r*2,c);
const C={w:0xf6f6f4,cap:0x8d9297,ti:0xaeb2b6,dk:0x40464d,blue:0x5aa2ff,gl:0xa5c4d6,seat:0x6c7883,wood:0xd8d2c6,gr:0x6f7f5c};const WH=4.6;
// walls along x or z with door openings [centre,width]
function wall(ax,at,a,b,o={}){const{h=WH,t=.45,glass=0,doors=[],y=0}=o;let segs=[],p=a;for(const[c,w]of[...doors].sort((q,r)=>q[0]-r[0])){segs.push([p,c-w/2]);p=c+w/2;
   const dm=(u,ww,hh,yy,tt,c2,m)=>ax=='x'?box(u,y+yy,at,ww,hh,tt,c2,m):box(at,y+yy,u,tt,hh,ww,c2,m);
   for(const s of[-1,1]){dm(c+s*w/2,.22,3.1,0,t+.15,C.ti,'metal');if(w<7)dm(c+s*(w/2-w*.12),w*.24,2.9,0,.08,C.gl,'glass');}
   dm(c,w,.2,3,t+.15,C.ti,'metal');if(!glass)dm(c,w,h-3.2,3.2,t,C.w);else dm(c,w,h-3.2,3.2,.1,C.gl,'glass');dm(c,w,.09,h,t+.05,C.cap);}
  segs.push([p,b]);for(const[u0,u1]of segs){if(u1-u0<.05)continue;const c=(u0+u1)/2,l=u1-u0,q=(u,ww,hh,yy,tt,c2,m)=>ax=='x'?box(u,y+yy,at,ww,hh,tt,c2,m):box(at,y+yy,u,tt,hh,ww,c2,m);
   if(!glass)q(c,l,h,0,t,C.w);else{q(c,l,h,0,.1,C.gl,'glass');q(c,l,.15,0,.25,C.ti,'metal');q(c,l,.15,h-.15,.25,C.ti,'metal');const n=Math.max(1,Math.round(l/2.6));for(let i=0;i<=n;i++)q(u0+l*i/n,.13,h,0,.25,C.ti,'metal');}
   q(c,l,.09,h,glass?.27:t+.04,C.cap);}}
const person=(x,z,y=0)=>{const c=[0xf1f1ef,0x59636e,0x8794a1,0x39424c][Math.floor(rnd()*4)];box(x-.11,y,z,.17,.85,.2,0x3b434c);box(x+.11,y,z,.17,.85,.2,0x3b434c);cyl(x,y+.8,z,.25,.65,c);sph(x,y+1.48,z,.14,0xc9a78d)};
const chair=(x,z)=>{cyl(x,0,z,.07,.45,C.dk);cyl(x,.45,z,.34,.12,C.seat);box(x,.5,z+.3,.55,.5,.1,C.seat)};
const desk=(x,z,w=2.6,n=2)=>{box(x,.72,z,w,.1,1,C.w);for(const s of[-1,1])box(x+s*(w/2-.15),0,z,.1,.72,.9,C.ti,'metal');for(let i=0;i<n;i++){const u=x+(i-(n-1)/2)*w/n;box(u,.95,z-.2,.95,.55,.06,C.dk);box(u,.98,z-.16,.87,.49,.02,0x9cc5ee,'glow');chair(u,z+.95)}};
const rack=(x,z)=>{box(x,0,z,1.1,2.5,1.2,0x59616a,'metal');box(x,.5,z+.61,.06,1.7,.02,C.blue,'glow');box(x,2.5,z,1.14,.06,1.24,C.ti,'metal')};
const bench=(x,z,w=6)=>{box(x,0,z,w,.9,1.3,0xe8e9ea);box(x,.9,z,w+.15,.07,1.45,C.w);for(let i=0;i<w/1.4;i++)cyl(x-w/2+.8+i*1.4,.97,z+(rnd()-.5)*.6,.13+rnd()*.14,.25+rnd()*.35,[C.ti,C.dk,0xbcd4e6][i%3],'metal');for(let i=0;i<w/2.4;i++)chair(x-w/2+1+i*2.2,z+1.2)};
const cab=(x,z,w)=>{box(x,0,z,w,2.2,.7,0xeceded);for(let i=1;i<w;i++)box(x-w/2+i,.1,z+.36,.04,2,.02,C.cap)};
const tor=(x,y,z,r,t,rx,ry,c,sc=1,m=M.metal)=>{const mm=m.clone();mm.color.set(c);const k=new T.Mesh(new T.TorusGeometry(r,t,16,72),mm);k.position.set(x,y,z);k.rotation.set(rx,ry,0);k.scale.set(1,1,sc);k.castShadow=k.receiveShadow=true;scene.add(k)};
const plant=(x,z)=>{cyl(x,0,z,.75,.7,C.w);for(let i=0;i<9;i++)sph(x+(rnd()-.5)*1.2,.6+rnd()*1.5,z+(rnd()-.5)*1.2,.35+rnd()*.25,[C.gr,0x83936c,0x5f7050][i%3])};
const tube=(x,z,r,h)=>{const g=new T.Mesh(new T.CylinderGeometry(r,r,h,72,1,true),Object.assign(M.glass.clone(),{side:T.DoubleSide,opacity:.2}));g.material.color.set(C.gl);g.position.set(x,h/2,z);scene.add(g);tor(x,h,z,r,.09,Math.PI/2,0,C.ti);tor(x,.08,z,r,.09,Math.PI/2,0,C.ti)};
const human=(x,y,z,k,c,m)=>{const q=(a,b,c0,r)=>0;sph(x-.13*k,y+1.66*k,z-.0,.115*k,c,m);const limb=(x0,y0,x1,y1,r)=>{for(let i=0;i<=9;i++){const t=i/9;sph(x+(x0+(x1-x0)*t)*k,y+(y0+(y1-y0)*t)*k,z,r*k,c,m)}};L['s'+m].at(-1)[0]=x;limb(0,1.15,0,1.4,.17);limb(0,.85,0,1.1,.145);for(const s of[-1,1]){limb(s*.09,.05,s*.09,.85,.075);limb(s*.2,1.4,s*.33,.75,.05)}};
// --- slab, floor tiles
box(0,-1.6,-4,139,1.1,68,0xd5d6d6);box(0,-.5,-4,137,.4,65,C.ti,'metal');
for(let x=-68;x<68;x+=4)for(let z=-36;z<28;z+=4){if(Math.abs(x+2)<24&&z>=20)continue;const pub=Math.abs(x+2)<24;const v=Math.floor((pub?226:214)+rnd()*9);box(x+2,-.12,z+2,3.95,.12,3.95,v<<16|v<<8|v-2)}
box(0,-.5,24,48,.42,8.6,0xcfcfcd);for(let i=0;i<3;i++)box(0,-.6-i*.3,28.9+i*.7,24,.3,.9,0xdcdcda);
// --- exterior envelope: glass, concrete piers
for(const s of[-1,1]){wall('z',s*68,-36,28,{glass:1});wall('x',28,s<0?-68:24,s<0?-24:68,{glass:1});wall('x',-36,s<0?-68:24,s<0?-24:68,{doors:[[s*47,3]]});
 for(let z=-36;z<=28;z+=8)box(s*68,0,z,1,WH+.1,1,C.w);for(let x=24;x<=68;x+=8.8)box(s*x,0,28,1,WH+.1,1,C.w);
 wall('z',s*24,-36,28,{t:1.1,doors:[[10,6],[-27,3],[-12,3]]});}
wall('x',-36,-24,24);wall('x',20,-24,24,{glass:1,doors:[[0,9]],h:WH});
// --- wings
for(const s of[-1,1]){const X=x=>s*x,xr=(a,b)=>s<0?[-b,-a]:[a,b];
 const cuts=s<0?[[-29,-10.5],[-10.5,8.5],[8.5,28]]:[[-29,-.5],[-.5,28]];
 const drs=cuts.flatMap(([a,b])=>b-a>22?[[a+6,3],[b-6,3]]:[[(a+b)/2,3.4]]);
 wall('z',X(30),-29,28,{glass:1,doors:drs});wall('z',X(30),-36,-29,{doors:[[-32.5,2.4]]});
 wall('x',-29,...xr(30,68),{doors:[[X(50),2.4]]});for(const x of[41,54])wall('z',X(x),-36,-29,{doors:[[-31,2.2]]}); // service strip
 for(let i=0;i<6;i++)rack(X(56.5+i*1.8),-33.2);for(let i=0;i<3;i++){cyl(X(44+i*3.6),0,-33.5,1.1,2.4,0xc7cbce,'metal');}for(let i=0;i<2;i++)box(X(34+i*4),0,-34,3,2.2,2,0xbfc3c6,'metal');
 for(const[a]of cuts.slice(1))wall('x',a,...xr(30,68),{glass:1,doors:[[X(34),2.4]]});
 box(X(27.1),.005,-4,.12,.02,62,C.blue,'glow');for(let z=-26;z<26;z+=9){person(X(26+rnd()*3),z+rnd()*5)}
 // corner glass offices at outer facade of each lab
 for(const[a,b]of cuts){wall('z',X(60),a,a+8,{glass:1,doors:[[a+5.5,2.2]],h:3.6});wall('x',a+8,...xr(60,68),{glass:1,h:3.6});desk(X(64),a+3.5,4,2);person(X(62),a+6.4);cab(X(64),a+.9,5)}}
// 1 AI companion lab (front-left): conversation booths around companion figures
for(let i=0;i<4;i++){const x=-35-i*6.2,z=23;tube(x,z,2.4,2.6);cyl(x,0,z,2.3,.1,0xe9edf1);chair(x-.9,z);cyl(x+1,0,z,.45,.5,C.w);human(x+1,.4,z,.8,0xdfe7ee,'wall');box(x,1,z-1.6,1.4,.9,.06,0x9cc5ee,'glow')}
for(let i=0;i<4;i++)desk(-36-i*6,14.5,4,3);for(let i=0;i<4;i++)person(-38-i*5,17.5);plant(-65.5,25.5);
// 2 digital memory lab: archive stacks + consoles
for(let r=0;r<3;r++)for(let i=0;i<9;i++)rack(-41-i*1.9,-7.5+r*3.6-.2);for(let i=0;i<3;i++)desk(-35.5,-6+i*4.6,4,2);cyl(-48,0,5,2,.35,C.w);cyl(-48,.35,5,1.7,.05,C.blue,'glow');for(let i=0;i<14;i++)sph(-48+(rnd()-.5)*2,.9+rnd()*1.4,5+(rnd()-.5)*2,.1+rnd()*.1,0x7db4ff,'holo');for(let i=0;i<3;i++)person(-45+i*2.5,2.8+i);
// 3 human sense lab: enclosed sensory booths + recliners
for(let i=0;i<4;i++){const x=-36-i*6;box(x,0,-27,4.8,3,.2,C.w);for(const s of[-1,1])box(x+s*2.4,0,-25,.2,3,4,C.w);box(x,0,-23,4.6,3,.08,C.gl,'glass');box(x,.02,-25,4.4,.04,3.8,0x46515c);box(x,.4,-25,.8,.3,1.9,C.w);box(x,.6,-25.9,.8,.75,.25,C.seat);tor(x,1.7,-25.3,.75,.06,0,0,0xcfd4d8)}
for(let i=0;i<4;i++)bench(-36-i*7.6+(i==3?1:0),-15,5.4);for(let i=0;i<4;i++)person(-38-i*5,-18.8);
// 4 human body lab (front-right): imaging gantries, gait lanes, wet benches
for(let i=0;i<3;i++){const x=36+i*8;tor(x,1.4,22,1.25,.42,0,0,0xf3f4f5,1.6,M.wall);tor(x,1.4,22.4,.86,.04,0,0,C.blue,1,M.glow);box(x,0,22,2.6,.4,1.5,C.w);box(x,.85,23.6,.8,.14,4.2,0xe1e5e8);box(x,0,24.2,.5,.85,1.8,C.ti,'metal');person(x+2.4,23)}
wall('x',17.5,32,58,{glass:1,h:3.4,doors:[[36,2.2],[46,2.2],[55,2.2]]});for(let r=0;r<2;r++)for(let i=0;i<3;i++)bench(37+i*8,8.5+r*5,6);
for(let i=0;i<4;i++){const x=38+i*5.4;box(x,0,3,1.4,.3,3,C.dk);for(const s of[-1,1])box(x+s*.65,.3,3.8-2,.08,1.1,.08,C.ti,'metal');box(x,1.35,1.8,1.4,.5,.06,0x9cc5ee,'glow');if(i%2)person(x,3.3,.3)}
// 5 digital identity lab: capture rigs + workstations
for(let i=0;i<3;i++){const x=38+i*8.2,z=-24;cyl(x,0,z,1.8,.2,C.w);tor(x,.21,z,1.5,.035,Math.PI/2,0,C.blue,1,M.glow);for(let k=0;k<9;k++){const a=k/9*6.283,X=x+2.5*Math.cos(a),Z=z+2.5*Math.sin(a);cyl(X,0,Z,.07,2.6,C.ti,'metal');for(const y of[.9,1.6,2.3])box(X,y,Z,.22,.2,.22,C.dk)}tor(x,2.6,z,2.5,.06,Math.PI/2,0,C.ti);person(x,z,.2)}
for(let r=0;r<3;r++)for(let i=0;i<4;i++)desk(36+i*5.6,-16+r*5.2,4,3);for(let i=0;i<6;i++)person(35+i*4,-18.6+rnd()*14);
// 6 human simulation centre
wall('x',-8,-24,24,{glass:1,doors:[[0,6],[-18,3],[18,3]]});
const CZ=-22;tube(0,CZ,8.5,WH);cyl(0,0,CZ,8.4,.06,0xf1f2f3);cyl(0,.06,CZ,3,.3,C.w);cyl(0,.36,CZ,2.3,.05,0x59616a);tor(0,.38,CZ,2.6,.05,Math.PI/2,0,C.blue,1,M.glow);tor(0,.08,CZ,6.6,.05,Math.PI/2,0,C.blue,1,M.glow);
tor(0,4.2,CZ,2.9,.26,Math.PI/2,0,0xeff1f2,1,M.wall);for(let k=0;k<4;k++){const a=.785+k*1.571;box(2.9*Math.cos(a),0,CZ+2.9*Math.sin(a),.4,4.3,.4,C.ti,'metal')}human(0,.4,CZ,1.1,0x6b7884,'wall');for(const s of[-1,1]){box(s*5.6,.7,CZ+2.5,1.8,1.3,.06,0xa8cdf0,'holo');desk(s*5.4,CZ+4,2.2,1);person(s*4.6,CZ+.6)}
for(const s of[-1,1]){wall('z',s*11.5,-36,-8,{glass:1,doors:[[-22,3]]});wall('x',-22-s*2,s<0?-24:11.5,s<0?-11.5:24,{glass:s<0?1:0,doors:[[s*14,2.4]]});}
cyl(-18,0,-30,3,.25,C.w);tor(-18,.27,-30,2.6,.04,Math.PI/2,0,C.blue,1,M.glow);human(-18,.3,-30,1.7,0x62a4f5,'holo');for(let i=0;i<5;i++)box(-18+(i-2)*2.2,.8,-35.4,2.1,2.6,.08,0x4d6d90);person(-14,-27);person(-21,-26);
for(let r=0;r<2;r++)for(let i=0;i<3;i++){const x=-21+i*3.6,z=-11.5-r*4.6;cyl(x,0,z,1.2,.12,0xe3e8ec);chair(x,z+.3);box(x,.9,z-.9,1.7,1,.06,0x9cc5ee,'glow')}
desk(18,-31,7,4);desk(18,-27,7,4);cab(18,-35.2,9);person(13.5,-29);person(22,-28.8);bench(17.5,-17,7);desk(17,-12,5,2);person(21,-12);
// 0 atrium
for(const[a,r]of[[4.6,.35],[3.4,.6]]){cyl(0,0,5,a,r,C.w)}cyl(0,.6,5,3,.05,0x4e565e);tor(0,.66,5,3.05,.05,Math.PI/2,0,C.blue,1,M.glow);human(0,.8,5,3.2,0x4f97f3,'holo');tube(0,5,3.2,7);tor(0,7,5,3.2,.2,Math.PI/2,0,C.ti);for(let k=0;k<4;k++)box(3.2*Math.cos(.785+k*1.571),0,5+3.2*Math.sin(.785+k*1.571),.2,7,.2,C.ti,'metal');
for(let i=0;i<24;i++){box(-7-i*.48,i*.2,-2.5,.5,.22,6,0xe4e4e1);if(i%4==0)for(const s of[-1,1])box(-7-i*.48,i*.2,-2.5+s*3,.06,1.2,.06,C.ti,'metal');for(const s of[-1,1])box(-7-i*.48,i*.2+.2,-2.5+s*3,.48,1,.05,C.gl,'glass')}
box(-21,4.5,-1,5.4,.4,13,C.w);box(-18.4,4.9,4,.06,1.1,3,C.gl,'glass');for(const z of[2,-6])cyl(-18.8,0,z,.3,4.5,C.ti,'metal');person(-21,-3,4.9);person(-21,2,4.9);box(-12.8,0,-2.5,.5,2.2,5,C.w);
for(const[x,z]of[[-15,13],[15,13],[-15,6],[15,-3]]){cyl(x,0,z,.45,8.5,C.ti,'metal')}for(const x of[-15,15])for(const z of[13])box(0,8.5,13,30.5,.35,.35,C.ti,'metal');
box(13,0,9,8,1.1,1.2,C.w);box(13,1.1,9,8.2,.08,1.4,C.ti,'metal');box(13,.15,9.62,7.6,.04,.02,C.blue,'glow');for(let i=0;i<3;i++)person(10.6+i*2.4,7.6);
for(let i=0;i<7;i++)if(i!=3){const x=(i-3)*1.9;box(x,0,16.4,.3,1.1,1.6,C.ti,'metal');box(x+.5,.2,16.4,.8,.9,.04,C.gl,'glass')}
for(const[x,z]of[[-10,11],[-10,15],[12,2],[19,2]])box(x,0,z,4.5,.45,1.1,C.w);for(const[x,z]of[[-21.5,17.5],[21.5,17.5],[-7,11],[21.5,-5.5]])plant(x,z);
for(let i=0;i<22;i++){const x=(rnd()-.5)*38,z=-6+rnd()*24;if(Math.hypot(x,z-5)>5.5&&!(x<-6&&z<2))person(x,z)}for(let i=0;i<5;i++)person(-6+i*3,22.5+rnd()*3);
box(0,.005,18,.12,.02,8,C.blue,'glow');
// instancing
const m4=new T.Matrix4(),q=new T.Quaternion(),Y=new T.Vector3(0,1,0),col=new T.Color();
for(const k in L){const mt=k.slice(1),im=new T.InstancedMesh(G[k[0]],M[mt],L[k].length);L[k].forEach(([x,y,z,w,h,d,c,r],i)=>{q.setFromAxisAngle(Y,r);m4.compose(new T.Vector3(x,y+h/2,z),q,new T.Vector3(w,h,d));im.setMatrixAt(i,m4);im.setColorAt(i,col.setHex(c))});im.castShadow=mt=='wall'||mt=='metal';im.receiveShadow=mt!='glow'&&mt!='holo';im.frustumCulled=false;scene.add(im)}
const gnd=new T.Mesh(new T.PlaneGeometry(900,900),new T.ShadowMaterial({opacity:.22}));gnd.rotation.x=-Math.PI/2;gnd.position.y=-1.6;gnd.receiveShadow=true;scene.add(gnd);
const az=.42,el=.86,hw=88,cam=new T.OrthographicCamera(-hw,hw,hw*9/16,-hw*9/16,1,600);const tg=new T.Vector3(0,0,-4.5);cam.position.set(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el)).multiplyScalar(220).add(tg);cam.lookAt(tg);
accumulate(ctx,cam,{W,H,N:200,ext:95,nb:.06,hemi:.55,sun:[-.7,1.3,.45],soft:.12,si:1.95,ki:1.6});window.ready=1;
