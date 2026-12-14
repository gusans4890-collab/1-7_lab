// 1층 내부 평면: 아트리움, 연구실 5곳, 시뮬레이션 센터
import * as T from 'three';
export const CARS=[]; // 지하 1층에 세워 둔 차. 회장은 어느 차든 운전할 수 있다
export const FL=[0,5.2,10.6,15.8,23.4,28.6,34.8,40.2,-11.9,-6.4]; // 1~6층, 7층·옥상, 8층, 지하 2층(비밀), 지하 1층 바닥 높이
export const wingOf=(n,s)=>n<2?[53.6,-35.6,27.6]:n<4?[49.6,-32.7,19.7]:s<0?[46.9,-29.7,37.7]:[55.7,-41.7,15.7]; // [바깥 x, 뒤 z, 앞 z]
export function buildInterior(scene){const DOORS=[],HUMANS=[];
const M={wall:new T.MeshStandardMaterial({roughness:.9}),metal:new T.MeshStandardMaterial({roughness:.35,metalness:.35}),glow:new T.MeshBasicMaterial({}),
 glass:new T.MeshStandardMaterial({roughness:.3,transparent:true,opacity:.2,depthWrite:false}),tint:new T.MeshStandardMaterial({color:0xffffff,roughness:.08,metalness:.55,transparent:true,opacity:.96,depthWrite:false}),frost:new T.MeshStandardMaterial({roughness:.75,transparent:true,opacity:.95}),holo:new T.MeshBasicMaterial({transparent:true,opacity:.45,depthWrite:false})};
const G={b:new T.BoxGeometry(1,1,1),c:new T.CylinderGeometry(.5,.5,1,40),s:new T.SphereGeometry(.5,24,16)},AL=[];let L={},Y0=0,root=scene;
let sd=11;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;
let TX=0,TZ=0;
const put=(g,m,x,y,z,w,h,d,c,ry=0)=>(L[g+m]??=[]).push([x+TX,y+Y0,z+TZ,w,h,d,c,ry]);           // centre x,z ; y = base
const PC=[0,1,2,3,4,5,'w'].map(i=>M['pc'+i]=new T.MeshBasicMaterial({toneMapped:false})),SCR=[],WORKERS=[];let staffed=1,ws=77;const wr=()=>(ws=ws*16807%2147483647)/2147483647;
// 모니터(파란 발광면)는 움직이는 화면으로 바꿔 끼운다
const box=(x,y,z,w,h,d,c=0xf4f4f2,m='wall',ry=0)=>{if(m=='glow'&&[0x9cc5ee,0x8fc0f2,0x6fb0f5,0x4f8df0].includes(c)){const l=Math.max(w,d),k=l/h>2.4?'w':Math.abs(Math.round(x*3.1+z*1.7))%6;m='pc'+k;c=0xffffff;if(l<1.2)SCR.push({x:x+TX,y:y+Y0,z:z+TZ,k})}put('b',m,x,y,z,w,h,d,c,ry)},
 work=(x,z,c,a=0,o={})=>{if(staffed&&!WORKERS.some(p=>p.g==root&&Math.hypot(p.x-x-TX,p.z-z-TZ)<.45))WORKERS.push({x:x+TX,y:Y0+(o.y||0),z:z+TZ,a,c:c??[0xffffff,0xf0f3f6,0x3f6fae,0x56697b,0x8fb3d9,0xffffff][Math.floor(wr()*6)],k:o.k||'sit',g:root})},stand=(x,z,a=0,c,o={})=>work(x,z,c,a,{k:'stand',...o}),sit=(x,z,c,a)=>work(x,z,c,a),
 cyl=(x,y,z,r,h,c,m='wall')=>put('c',m,x,y,z,r*2,h,r*2,c),sph=(x,y,z,r,c,m='wall')=>put('s',m,x,y,z,r*2,r*2,r*2,c);
const C={w:0xf6f6f4,cap:0x8d9297,ti:0xd3d7db,dk:0x40464d,blue:0x5aa2ff,gl:0xa5c4d6,seat:0x6c7883,wood:0xd8d2c6,gr:0x6f7f5c};const WH=4.6;
// walls along x or z with door openings [centre,width]
function wall(ax,at,a,b,o={}){const{h=WH,t=.45,glass=0,doors=[],y=0}=o;const gm=o.tint?'tint':o.fr?'frost':'glass',gc=o.tint?0x2a3238:o.fr?0xdfe7ea:C.gl;let segs=[],p=a;for(const[c,w]of[...doors].sort((q,r)=>q[0]-r[0])){segs.push([p,c-w/2]);p=c+w/2;
   const dm=(u,ww,hh,yy,tt,c2,m)=>ax=='x'?box(u,y+yy,at,ww,hh,tt,c2,m):box(at,y+yy,u,tt,hh,ww,c2,m);
   for(const s of[-1,1]){dm(c+s*w/2,.22,3.1,0,t+.15,C.ti,'metal');}
   if(!o.open?.includes(c))DOORS.push({ax,at:at+(ax=='x'?TZ:TX),c:c+(ax=='x'?TX:TZ),w,y:Y0,steel:o.steel,solid:o.solid,fr:o.fr,tint:o.tint,fire:o.fire,sw:o.sw,lock:o.lock?.[c]});dm(c,w,.2,3,t+.15,C.ti,'metal');if(!glass)dm(c,w,h-3.2,3.2,t,C.w);else dm(c,w,h-3.2,3.2,.1,gc,gm);dm(c,w,.09,h,t+.05,C.cap);}
  segs.push([p,b]);for(const[u0,u1]of segs){if(u1-u0<.05)continue;const c=(u0+u1)/2,l=u1-u0,q=(u,ww,hh,yy,tt,c2,m)=>ax=='x'?box(u,y+yy,at,ww,hh,tt,c2,m):box(at,y+yy,u,tt,hh,ww,c2,m);
   if(!glass)q(c,l,h,0,t,C.w);else{q(c,l,h,0,.1,gc,gm);q(c,l,.15,0,.25,C.ti,'metal');q(c,l,.15,h-.15,.25,C.ti,'metal');const n=Math.max(1,Math.round(l/2.6));for(let i=0;i<=n;i++)q(u0+l*i/n,.13,h,0,.25,C.ti,'metal');}
   q(c,l,.09,h,glass?.27:t+.04,C.cap);}}
const person=()=>{};
const chair=(x,z)=>{cyl(x,0,z,.07,.45,C.dk);cyl(x,.45,z,.34,.12,C.seat);box(x,.5,z+.3,.55,.5,.1,C.seat)};
const desk=(x,z,w=2.6,n=2)=>{box(x,.72,z,w,.1,1,C.w);for(const s of[-1,1])box(x+s*(w/2-.15),0,z,.1,.72,.9,C.ti,'metal');for(let i=0;i<n;i++){const u=x+(i-(n-1)/2)*w/n;box(u,.95,z-.2,.95,.55,.06,C.dk);box(u,.98,z-.16,.87,.49,.02,0x9cc5ee,'glow');chair(u,z+.95);if(wr()<.72)work(u,z+.95)}};
const rack=(x,z)=>{box(x,0,z,1.1,2.5,1.2,0x59616a,'metal');box(x,.5,z+.61,.06,1.7,.02,C.blue,'glow');box(x,2.5,z,1.14,.06,1.24,C.ti,'metal')};
const bench=(x,z,w=6)=>{box(x,0,z,w,.9,1.3,0xe8e9ea);box(x,.9,z,w+.15,.07,1.45,C.w);for(let i=0;i<w/1.4;i++)cyl(x-w/2+.8+i*1.4,.97,z+(rnd()-.5)*.6,.13+rnd()*.14,.25+rnd()*.35,[C.ti,C.dk,0xbcd4e6][i%3],'metal');for(let i=0;i<w/2.4;i++){const u=x-w/2+1+i*2.2;chair(u,z+1.2);if(wr()<.5)work(u,z+1.2)}};
const cab=(x,z,w)=>{box(x,0,z,w,2.2,.7,0xeceded);for(let i=1;i<w;i++)box(x-w/2+i,.1,z+.36,.04,2,.02,C.cap)};
const tor=(x,y,z,r,t,rx,ry,c,sc=1,m=M.metal)=>{const mm=m.clone();mm.color.set(c);const k=new T.Mesh(new T.TorusGeometry(r,t,16,72),mm);k.position.set(x+TX,y,z+TZ);k.rotation.set(rx,ry,0);k.scale.set(1,1,sc);k.castShadow=k.receiveShadow=true;k.position.y+=Y0;root.add(k)};
const plant=(x,z)=>{cyl(x,0,z,.75,.7,C.w);for(let i=0;i<9;i++)sph(x+(rnd()-.5)*1.2,.6+rnd()*1.5,z+(rnd()-.5)*1.2,.35+rnd()*.25,[C.gr,0x83936c,0x5f7050][i%3])};
const tube=(x,z,r,h)=>{const g=new T.Mesh(new T.CylinderGeometry(r,r,h,72,1,true),Object.assign(M.glass.clone(),{side:T.DoubleSide,opacity:.2}));g.material.color.set(C.gl);g.position.set(x+TX,h/2+Y0,z+TZ);root.add(g);tor(x,h,z,r,.09,Math.PI/2,0,C.ti);tor(x,.08,z,r,.09,Math.PI/2,0,C.ti)};
const shaft=(h,upper)=>{for(const z of[1.4,4.6]){const q=z<3?1:-1;for(const s of[-1,1])box(22.6,0,z+s*1.53,2.4,h,.03,C.gl,'glass');box(upper?21.4:23.8,0,z,.03,h,3.06,C.gl,'glass');if(h>2.95)box(upper?23.8:21.4,2.95,z,.03,h-2.95,3.06,C.gl,'glass');for(const a of[-1,1])for(const b of[-1,1])if(b!=q||z<3)box(22.6+a*1.25,0,z+b*1.56,.1,h,.1,C.ti,'metal')}};
// 전용 엘리베이터 승강로가 지나가는 자리를 비운 바닥판
const SH=[21.35,23.85,-.25,6.25],LH=[19.79,23.41,-35.71,-32.09],VH=[-23.94,-21.26,-32.96,-30.24],EH=[17.86,20.54,-28.6,-25.4]; // 회장 전용 / 6~7층 전용 승강로 자리
const fbox=(x,y,z,w,h,d,c,hs=[VH],i=0)=>{const x0=x-w/2,x1=x+w/2,z0=z-d/2,z1=z+d/2;for(;i<hs.length;i++){const[a,b,e,g]=hs[i];if(x1<=a||x0>=b||z1<=e||z0>=g)continue;const l=Math.max(x0,a),m=Math.min(x1,b);for(const[p,q,u,v]of[[x0,a,z0,z1],[b,x1,z0,z1],[l,m,z0,e],[l,m,g,z1]])if(q-p>.005&&v-u>.005)fbox((p+q)/2,y,(u+v)/2,q-p,h,v-u,c,hs,i+1);return}box(x,y,z,w,h,d,c)};
const well=n=>{const h=n<6?FL[n+1]-FL[n]:4.6,o={h:h-.1,t:.3};wall('x',2,-24,-18.9,o);wall('x',-8,-24,-18.9,o);wall('z',-18.9,-8,2,{...o,doors:n?[]:[[.4,1.3]],fire:1,sw:1});wall('z',n?-24:-23.8,-8,2,{...o,doors:n?[[.4,1.3]]:[],fire:1,sw:-1});
 if(n)box(-21.45,-.3,.4,4.8,.3,3.2,0xb9bdc0);box(-21.45,2.6,1.8,2.4,.12,.06,0xfff6e0,'glow');
 if(n<6){const K=Math.round(h/.4),st=h/2/K,tr=4.8/K;for(let i=0;i<K;i++){box(-20.2,i*st,-1.2-(i+.5)*tr,2.3,st,tr+.02,0xb9bdc0);box(-20.2,(i+1)*st-.02,-1.2-i*tr-.04,2.3,.025,.07,0xe8c84a);box(-22.7,h/2+i*st,-6+(i+.5)*tr,2.3,st,tr+.02,0xb9bdc0);box(-22.7,h/2+(i+1)*st-.02,-6+i*tr+.04,2.3,.025,.07,0xe8c84a)}
  box(-21.45,h/2-.3,-7,4.8,.3,2,0xb9bdc0);box(-21.45,0,-3.6,.14,h,4.8,0xdfe1e2);box(-21.45,h/2+2.2,-7.8,2.4,.12,.06,0xfff6e0,'glow')}};
// 회장 전용 승강로: 왼쪽 기둥 속을 지나 7층과 지하에만 문이 있다. 다른 층에서는 보이지 않는다
const vip=n=>{const a=TX,b=TZ;TX=-52;TZ=-5;const h=n==8?11.88:n==7?4.55:FL[n+1]-FL[n]-.02,z=-26.6,k=n>6;for(const s of[-1,1])box(29.4,0,z+s*1.36,2.6,h,.1,C.w);box(28.08,0,z,.1,h,2.8,C.w);if(!k)box(30.72,0,z,.1,h,2.8,C.w);else box(30.7,2.9,z,.2,h-2.9,2.8,n==8?0x7d848a:0x5c3f2d);TX=a;TZ=b};
// 6층과 7층만 오가는 임원 전용 승강로
const exec=h=>{for(const s of[-1,1])box(19.2,0,-27+s*1.36,2.6,h,.1,0x5c3f2d);box(17.88,0,-27,.1,h,2.8,0x5c3f2d);box(20.5,2.9,-27,.2,h-2.9,2.8,0x5c3f2d)};
// 책이 꽂힌 벽면 책장. ax: 놓인 방향
const bks=(ax,x,z,l)=>{const B=[0x8fa3b5,0xc9b79a,0x5d7387,0xb5695a,0xd9d2c4,0x7d9175],q=(u,y,d,ww,hh,dd,c)=>ax=='x'?box(x+u,y,z+d,ww,hh,dd,c):box(x+d,y,z+u,dd,hh,ww,c);q(0,0,-.33,l,2.6,.05,0x4a3225);for(const s of[-1,1])q(s*(l/2-.04),0,0,.08,2.6,.7,0x5c4030);for(let y=0;y<2.6;y+=.62){q(0,y,0,l,.07,.7,0x5c4030);if(y<2.4)for(let u=-l/2+.22;u<l/2-.15;u+=.26)q(u,y+.07,.1,.2,.36+(u*37%1+1)%1*.14,.4,B[Math.floor(wr()*6)])}};
const hidden=()=>{const Z=-31.8,DK=0x3a4046;box((11.7+17.3)/2,0,Z,5.6,4.6,.2,C.w);box((19.1+23.5)/2,0,Z,4.4,4.6,.2,C.w);box(18.2,2.6,Z,1.8,2,.2,C.w);for(const x of[12.72,14.72])bks('x',x,Z+.45,2);bks('x',16.5,Z+.45,1.6);for(const x of[20.15,22.3])bks('x',x,Z+.45,2.1);DOORS.push({ax:'x',at:Z,c:18.2,w:1.8,y:0,lock:'연구 서가',sw:1});
 // 책장 뒤: 작은 전실과 큰 승강로
 box(16.6,0,-33.85,.2,4.6,3.9,DK);for(const z of[-35.71,-32.09])box(21.6,0,z,3.62,4.6,.06,DK);box(23.41,0,-33.9,.06,4.6,3.6,DK);box(19.79,2.95,-33.9,.2,1.65,3.6,DK);box(18.2,4.5,-33.9,2.6,.05,.3,0x9fd0ff,'glow');box(18.2,.005,-33.9,3,.01,3.6,0x2b3138);for(let i=0;i<4;i++)box(17.1+i*.75,.012,-32.4,.4,.012,.25,0xe8c84a)};
const zSeat=(x,z,a)=>{cyl(x,0,z,.06,.45,C.dk);cyl(x,.45,z,.3,.1,C.seat);box(x+.28*Math.sin(a),.5,z+.28*Math.cos(a),.46,.45,.08,C.seat,'wall',a)},XS=[],P2=Math.PI/2,zmat=(c,o={})=>Object.assign(new T.MeshStandardMaterial({color:c,roughness:.5,side:T.DoubleSide}),o),
 zmesh=(g,m,x,y,z,rx=0)=>{const k=new T.Mesh(g,m);k.position.set(x+TX,y+Y0,z+TZ);k.rotation.x=rx;k.receiveShadow=true;root.add(k);return k},
 zarc=(x,z,rr,y,h,t0,t1,m,hit)=>{zmesh(new T.CylinderGeometry(rr,rr,h,Math.max(8,Math.ceil((t1-t0)*24)),1,true,t0,t1-t0),m,x,y+h/2,z);if(hit)for(let t=t0;t<=t1+.001;t+=.3/rr){const u=x+TX+rr*Math.sin(t),v=z+TZ+rr*Math.cos(t);XS.push([u-.17,u+.17,v-.17,v+.17,Y0+y,Y0+y+h])}},
 zring=(x,z,y,r0,r1,m)=>zmesh(r0?new T.RingGeometry(r0,r1,96):new T.CircleGeometry(r1,96),m,x,y,z,P2),
 ztree=(x,z)=>{cyl(x,0,z,1.15,.6,C.w);cyl(x,.6,z,1.02,.02,0x4a3a2c);cyl(x,.6,z,.13,2.6,0x6b5540);for(let i=0;i<16;i++){const a=i*2.4,d=i?.5+rnd()*.9:0;sph(x+d*Math.cos(a),2.9+rnd()*1.5,z+d*Math.sin(a),.75+rnd()*.35,[0x4f7a3a,0x5f8a44,0x456d33][i%3])}};
// 남녀 화장실 한 쌍(가로 4m, 깊이 4.5m). x0: 왼쪽 끝, zd: 문이 달린 벽, dir: 방이 뻗는 쪽(+1이면 +z), wd: 여자 화장실 문 위치
const wc=(x0,zd,dir=1,h=WH,wd=x0+2.6)=>{const z1=zd+dir*4.5,zm=zd+dir*2.25,Z=q=>zd+dir*q;
 wall('x',zd,x0+.1,x0+3.9,{doors:[[x0+1,.95],[wd,.95]],solid:1,t:.15});wall('z',x0+2,Math.min(zd,z1),Math.max(zd,z1),{t:.15});box(x0+3.85,0,zm,.12,h,4.5,C.w);box(x0+.17,0,zm,.1,h,4.5,C.w);box(x0+2,0,Z(4.4),3.9,h,.1,C.w);
 for(const[cx,men]of[[x0+1,1],[x0+3,0]]){const sx=men?x0+1.67:x0+3.53;box(cx,.004,zm,1.84,.02,4.3,men?0xd5dde4:0xe6dde0);
  for(const[o,w]of[[-.55,.75],[.6,.6]])box(cx+o,0,Z(2.9),w,2.1,.05,men?0x9db4c8:0xd8a7b1);box(cx,0,Z(3.5),.05,2.1,1.1,men?0x9db4c8:0xd8a7b1);
  for(const u of[-.45,.45]){cyl(cx+u,0,Z(3.9),.19,.42,C.w);box(cx+u,.42,Z(4.23),.4,.5,.15,C.w)}
  box(sx,0,Z(1.25),.5,.82,1.4,C.w);for(const q of[-.35,.35])cyl(sx,.82,Z(1.25+q),.15,.05,0xcfd6db,'metal');box(men?x0+1.91:x0+3.79,1.15,Z(1.25),.03,.85,1.3,0xcfe3ef,'metal');
  if(men)for(const q of[.9,1.8])box(x0+.34,.45,Z(q),.26,.72,.4,C.w);box(cx,h-.24,zm,.3,.04,2.4,0xfff6e0,'glow')}},// 층별 화장실: 남자는 왼쪽 날개, 여자는 오른쪽 날개 복도 끝에 4m 폭 한 칸씩
 wc1=(xa,xb,zd,dir,men,h=WH)=>{const Z=q=>zd+dir*q,zm=Z(2.25),c=(xa+xb)/2,out=xa<0?xa:xb,inn=xa<0?xb:xa,so=Math.sign(out-c),fc=men?0xd5dde4:0xe6dde0,pc=men?0x9db4c8:0xd8a7b1,sw=(xb-xa)/2;
  wall('x',zd,xa-.2,xb+.2,{doors:[[c,1]],solid:1,t:.15});for(const x of[xa-.06,xb+.06])box(x,0,zm,.12,h,4.5,C.w);box(c,0,Z(4.44),xb-xa+.3,h,.1,C.w);box(c,.004,zm,xb-xa,.02,4.4,fc);
  for(let i=0;i<2;i++){const sx=xa+sw*(i+.5);box(sx,0,Z(2.95),sw-.14,2.1,.05,pc);cyl(sx,0,Z(3.95),.19,.42,C.w);box(sx,.42,Z(4.28),.42,.5,.15,C.w);box(sx,2.3,Z(3.7),.2,.04,.2,0xfff6e0,'glow')}box(xa+sw,0,Z(3.7),.05,2.1,1.5,pc);
  const ix=inn+so*.3;box(ix,0,Z(1.5),.5,.82,1.9,C.w);for(const q of[1,2])cyl(ix,.82,Z(q),.15,.05,0xcfd6db,'metal');box(inn+so*.05,1.15,Z(1.5),.03,.85,1.8,0xcfe3ef,'metal');
  if(men)for(const q of[.8,1.5,2.2])box(out-so*.17,.45,Z(q),.26,.72,.4,C.w);else{box(out-so*.25,0,Z(1.5),.45,.45,1.4,0xd8a7b1);box(out-so*.04,1.1,Z(1.5),.03,1,1.2,0xcfe3ef,'metal')}
  box(c,h-.24,zm,.3,.04,2.6,0xfff6e0,'glow')},
 wcs=(z1,z2=z1)=>{wc1(-27.75,-24.6,z1-4.5,1,1);wc1(24.6,27.75,z2-4.5,1,0)};
const human=(x,y,z,k,c,m)=>HUMANS.push({x:x+TX,y:y+Y0,z:z+TZ,k,c,m,g:root});
// --- slab, floor tiles
fbox(0,-1.6,-4,111,1.1,68,0xd5d6d6,[VH,LH,SH,[54,56,-23,28.2]]);fbox(0,-.5,-4,109,.4,65,C.ti,[VH,LH,SH,[54,56,-23,28.2]]);
for(let x=-54;x<54;x+=4)for(let z=-36;z<28;z+=4){if(Math.abs(x+2)<24&&z>=20)continue;const pub=Math.abs(x+2)<24;const v=Math.floor((pub?204:196)+rnd()*8);fbox(x+2,-.12,z+2,3.95,.12,3.95,v<<16|(v+2)<<8|v+5,[VH,LH,SH])}
box(0,-.5,26.2,48,.42,13,0xcfcfcd);for(let x=-18;x<18;x+=4)for(let z=20;z<28;z+=4)box(x+2,-.12,z+2,3.95,.12,3.95,0xd2d4d7);for(const s of[-1,1]){for(const z of[19.2,23.4]){box(s*14.5,0,z,4.6,.45,1.1,C.w);box(s*14.5,.45,z+.45,4.6,.5,.2,C.w)}box(s*14.5,0,21.3,1.6,.4,.9,0x6b5540);box(s*5.6,0,18.2,.9,1.1,.5,0x24384f);box(s*5.6,1.1,18.2,.9,.6,.06,0x9cc5ee,'glow');box(s*11,5.9,24,7,.06,.3,0xffffff,'glow')}for(let i=0;i<3;i++)box(0,-.6-i*.3,33.1+i*.7,24,.3,.9,0xdcdcda);
// --- exterior envelope: glass, concrete piers
for(const s of[-1,1]){
 wall('z',s*24,-36,28,{t:1.1,doors:s<0?[[10,6],[-27,3],[-12,3]]:[[10,6],[-12,1.5]]});}
wall('x',-36,-24,24);wall('x',28,-6.2,6.2,{glass:1,tint:1,doors:[[0,9]],h:6.4});for(const s of[-1,1]){wall('x',28,s<0?-23.5:9.8,s<0?-9.8:23.5,{glass:1,tint:1,h:6.4});box(s*8,2.9,28,3.6,3.5,.1,0x2a3238,'tint');box(s*8,2.62,28,3.6,.12,.3,C.ti,'metal');cyl(s*8,2.5,28,1.8,.35,C.ti,'metal');cyl(s*8,.0,28,1.75,.015,0x8b9197);}
// --- wings
for(const s of[-1,1]){const X=x=>s*x,xr=(a,b)=>s<0?[-b,-a]:[a,b];
 const cuts=s<0?[[-36,-10.5],[-10.5,8.5],[8.5,28]]:[[-36,-2],[-2,28]];
 const drs=cuts.flatMap(([a,b])=>b-a>26?[[a+6,3],[b-6,3]]:[[(a+b)/2,3.4]]);
 wall('z',X(28),-36,28,{glass:1,fr:1,doors:drs});
 for(const[a]of cuts.slice(1))wall('x',a,...xr(28,54),{glass:1,fr:1,doors:[[X(31),2.4]]});
 box(X(26),.005,-4,.12,.02,62,C.blue,'glow')}
// 1 AI companion lab
for(const x of[34.8,42.8])stand(x,20.6,Math.PI,0xffffff);for(const x of[33.5,41.5])stand(x+3.4,-29.6,0,0xffffff);
for(let i=0;i<4;i++){const x=-33-i*6,z=23.5;tube(x,z,2.4,2.6);cyl(x,0,z,2.3,.1,0xe9edf1);chair(x-.9,z);cyl(x+1,0,z,.45,.5,C.w);human(x+1,.4,z,.8,0xdfe7ee,'wall');box(x,1,z-1.6,1.4,.9,.06,0x9cc5ee,'glow')}
for(let i=0;i<3;i++)desk(-36-i*6,13,4,3);plant(-52,11);
// 2 digital memory lab
for(let k=0;k<3;k++)for(let i=0;i<9;i++)rack(-36.5-i*1.9,-8.4+k*3.1);for(let i=0;i<2;i++)desk(-34.5-i*5.5,4.6,4,2);cyl(-48,0,4.5,2,.35,C.w);cyl(-48,.35,4.5,1.7,.05,C.blue,'glow');for(let i=0;i<14;i++)sph(-48+(rnd()-.5)*2,.9+rnd()*1.4,4.5+(rnd()-.5)*2,.1+rnd()*.1,0x7db4ff,'holo');
// 3 human sense lab
for(let i=0;i<4;i++){const x=-33.2-i*5.8;box(x,0,-34,4.8,3,.2,C.w);for(const s of[-1,1])box(x+s*2.4,0,-32,.2,3,4,C.w);box(x,0,-30,4.6,3,.08,C.gl,'glass');box(x,.02,-32,4.4,.04,3.8,0x46515c);box(x,.4,-32,.8,.3,1.9,C.w);box(x,.6,-32.9,.8,.75,.25,C.seat);tor(x,1.7,-32.3,.75,.06,0,0,0xcfd4d8)}
for(const z of[-14,-19])for(let i=0;i<3;i++)bench(-35-i*7,z,5.4);for(let i=0;i<3;i++)desk(-36-i*6.5,-26,4,3);
// 4 human body lab
for(let i=0;i<3;i++){const x=33+i*8;tor(x,1.4,22,1.25,.42,0,0,0xf3f4f5,1.6,M.wall);tor(x,1.4,22.4,.86,.04,0,0,C.blue,1,M.glow);box(x,0,22,2.6,.4,1.5,C.w);box(x,.85,23.6,.8,.14,4.2,0xe1e5e8);box(x,0,24.2,.5,.85,1.8,C.ti,'metal')}
wall('x',17.5,31,54,{glass:1,h:3.4,doors:[[34,2.2],[42,2.2],[50,2.2]]});for(let k=0;k<2;k++)for(let i=0;i<3;i++)bench(36+i*7,9+k*4.6,5.4);
for(let i=0;i<4;i++){const x=36+i*5;box(x,0,1.5,1.4,.3,3,C.dk);for(const s of[-1,1])box(x+s*.65,.3,.3,.08,1.1,.08,C.ti,'metal');box(x,1.35,.3,1.4,.5,.06,0x9cc5ee,'glow')}
// 5 digital identity lab
for(let i=0;i<3;i++){const x=33.5+i*8,z=-31;cyl(x,0,z,1.8,.2,C.w);tor(x,.21,z,1.5,.035,Math.PI/2,0,C.blue,1,M.glow);for(let k=0;k<9;k++){const a=k/9*6.283,X=x+2.5*Math.cos(a),Z=z+2.5*Math.sin(a);cyl(X,0,Z,.07,2.6,C.ti,'metal');for(const y of[.9,1.6,2.3])box(X,y,Z,.22,.2,.22,C.dk)}tor(x,2.6,z,2.5,.06,Math.PI/2,0,C.ti)}
for(let k=0;k<3;k++)for(let i=0;i<4;i++)desk(34+i*5.6,-24+k*5.4,4,3);
// 6 human simulation centre
wall('x',-8,-24,11.5,{glass:1,fr:1,doors:[[0,6],[-18,3]]});wall('x',-8,11.5,24,{solid:1});wall('z',23.55,-12.75,-11.25,{doors:[[-12,1.2]],solid:1,t:.15}); // 1차문: 날개 복도 안쪽의 평범한 사무실 문

const CZ=-22,RR=10.2;{
 // 둥근 벽: 아래는 반투명 유리, 위는 흰 패널, 사이에 파란 띠. 앞(정문 쪽)과 양옆에 입구
 const gl=zmat(0xdfe7ea,{transparent:true,opacity:.5,depthWrite:false,roughness:.2}),wp=zmat(0xf1f2f3,{roughness:.85}),bl=new T.MeshBasicMaterial({color:0x4f95ff,side:T.DoubleSide});
 for(const[a,b]of[[.3,3*P2-.17],[3*P2+.17,4*P2-.3]]){zarc(0,CZ,RR,0,2.45,a,b,gl,1);zarc(0,CZ,RR,2.45,.09,a,b,bl);zarc(0,CZ,RR,2.54,2.06,a,b,wp);zarc(0,CZ,RR-.05,3.6,.04,a,b,bl);
  for(let t=a;t<=b+.001;t+=(b-a)/Math.max(1,Math.round((b-a)/.21)))box(RR*Math.sin(t)*.995,0,CZ+RR*Math.cos(t)*.995,.11,WH,.11,C.ti,'metal')}
 // 천장: 바깥 흰 고리, 빛 고리, 한 단 내려온 회색 고리, 가운데 큰 빛 원
 zring(0,CZ,4.5,6.8,RR+.3,zmat(0xf6f7f7,{roughness:.9}));zring(0,CZ,4.49,6.25,6.8,new T.MeshBasicMaterial({color:0xffffff,side:T.DoubleSide,toneMapped:false}));zring(0,CZ,4.3,3.5,6.25,zmat(0xdcdfe2,{roughness:.8}));
 zarc(0,CZ,6.25,4.3,.2,0,4*P2,zmat(0xd0d4d8));zarc(0,CZ,3.5,4.3,.2,0,4*P2,zmat(0xd0d4d8));zring(0,CZ,4.48,0,3.5,new T.MeshBasicMaterial({color:0xffffff,side:T.DoubleSide,toneMapped:false}));
 // 바닥 원 무늬
 zring(0,CZ,.008,9.45,9.7,zmat(0x5d656e));zring(0,CZ,.009,5.05,5.15,new T.MeshBasicMaterial({color:0x4f95ff}));zring(0,CZ,.009,4.05,4.13,new T.MeshBasicMaterial({color:0x4f95ff}));
 for(let k=0;k<8;k++){const t=k*P2/2+P2/4,m=7.4;box(m*Math.sin(t),.006,CZ+m*Math.cos(t),.05,.01,4.4,0x8a939c,'wall',t)}
 // 스캐너 파빌리온: 흰 기단, 기둥 넷, 카메라가 박힌 지붕판
 cyl(0,0,CZ,3,.26,C.w);cyl(0,.26,CZ,2.6,.18,C.w);cyl(0,.44,CZ,1.5,.02,0x2b3440);tor(0,.47,CZ,1.52,.04,P2,0,C.blue,1,M.glow);tor(0,.27,CZ,2.62,.035,P2,0,C.blue,1,M.glow);tor(0,.03,CZ,3.05,.04,P2,0,C.blue,1,M.glow);
 for(let k=0;k<4;k++){const t=k*P2+P2/2;cyl(2.2*Math.sin(t),.44,CZ+2.2*Math.cos(t),.26,3,0xf4f5f6)}
 for(const x of[-.75,.75]){box(x,.44,CZ-1.7,.22,2.9,.22,0x1c2229,'metal');box(x,.7,CZ-1.58,.06,2.4,.02,C.blue,'glow')}
 cyl(0,3.44,CZ,2.75,.34,0xf4f5f6);tor(0,3.42,CZ,2.05,.05,P2,0,C.blue,1,M.glow);for(let k=0;k<14;k++){const t=k/14*4*P2;box(2.4*Math.sin(t),3.32,CZ+2.4*Math.cos(t),.14,.1,.14,0x1c2229,'metal')}
 for(const t of[.4,2.5,4.6])cyl(1.6*Math.sin(t),3.78,CZ+1.6*Math.cos(t),.035,.52,C.ti,'metal');
 human(0,.47,CZ,1.1,0x6b7884,'wall');
 // 벽을 따라 휜 책상과 모니터
 for(const[a,b]of[[.5,1.15],[5.13,5.78],[2.02,2.62],[3.66,4.26]]){const n=5,R1=8.55;for(let i=0;i<n;i++){const t=a+(b-a)*(i+.5)/n,l=R1*(b-a)/n+.04,x=R1*Math.sin(t),z=CZ+R1*Math.cos(t);box(x,0,z,l,.9,.65,C.w,'wall',t);box(x,.9,z,l+.02,.05,.8,0xf7f7f5,'wall',t);box((R1-.33)*Math.sin(t),.6,CZ+(R1-.33)*Math.cos(t),l,.04,.02,C.blue,'glow',t)}
  for(const f of[.2,.5,.8]){const t=a+(b-a)*f,m=R1+.12;box(m*Math.sin(t),.95,CZ+m*Math.cos(t),.06,.55,.06,C.dk);box(m*Math.sin(t),1.08,CZ+m*Math.cos(t),.82,.5,.05,C.dk,'wall',t);box((m-.04)*Math.sin(t),1.11,CZ+(m-.04)*Math.cos(t),.76,.44,.02,0x9cc5ee,'glow',t);const c=R1-1.05;zSeat(c*Math.sin(t),CZ+c*Math.cos(t),t+Math.PI);if(f!=.8)work(c*Math.sin(t),CZ+c*Math.cos(t),0xffffff,t+Math.PI)}}
 // 세워 둔 홀로그램 화면
 for(const t of[1.28,1.86,4.42,5.0]){const m=7.1,x=m*Math.sin(t),z=CZ+m*Math.cos(t);cyl(x,0,z,.32,.04,C.ti,'metal');cyl(x,0,z,.04,1.55,C.ti,'metal');box(x,1.5,z,1.75,1.1,.03,0xa8cdf0,'holo',t);box(x,1.5,z,1.8,.03,.05,C.ti,'metal',t);box(x,2.6,z,1.8,.03,.05,C.ti,'metal',t);
  for(const[o,h]of[[-.45,.55],[.15,.3],[.5,.42]])box(x+Math.cos(t)*o,1.7,z-Math.sin(t)*o,.36,h,.02,C.blue,'glow',t)}
 // 뒤쪽 디지털 트윈 룸 출입문
 box(0,0,CZ-RR+.25,4.6,3.1,.12,0x1d3550,'metal');for(const x of[-2.3,0,2.3])box(x,0,CZ-RR+.2,.08,3.1,.16,C.ti,'metal');box(0,3.1,CZ-RR+.2,4.7,.08,.16,C.blue,'glow');
}
wall('z',-11.5,-36,-8,{glass:1,fr:1,doors:[[-22,3]]});wall('x',-20,-24,-11.5,{glass:1,doors:[[-14,2.4]]});wall('z',11.5,-36,-8,{});wall('x',-24,11.5,24,{doors:[[14,1.6]],lock:{14:'보안구역'},steel:1,sw:-1}); // 2차문: 철문

cyl(-18,0,-30,3,.25,C.w);tor(-18,.27,-30,2.6,.04,Math.PI/2,0,C.blue,1,M.glow);human(-18,.3,-30,1.7,0x62a4f5,'holo');for(let i=0;i<5;i++)box(-18+(i-2)*2.2,.8,-35.4,2.1,2.6,.08,0x4d6d90);person(-14,-27);person(-21,-26);
for(let r=0;r<2;r++)for(let i=0;i<3;i++){const x=-21+i*3.6,z=-11.5-r*4.6;cyl(x,0,z,1.2,.12,0xe3e8ec);chair(x,z+.3);box(x,.9,z-.9,1.7,1,.06,0x9cc5ee,'glow')}
hidden();{const NV=0x1b2a3a;box(17.7,.006,-27.9,12.2,.02,7.6,0x232b33);for(const x of[11.9,23.3])box(x,0,-27.9,.12,4.5,7.4,NV);box(12.35,0,-24.38,1.5,4.5,.1,NV);box(19.35,0,-24.38,8.9,4.5,.1,NV);box(14,3.05,-24.38,1.8,1.45,.1,NV);
 for(const x of[11.98,23.22])for(const y of[.9,3.4])box(x,y,-27.9,.04,.05,7.2,C.blue,'glow');for(let i=0;i<5;i++)box(13.3+i*2.2,.012,-27.9,.06,.012,7.2,0x2f6fd0,'glow');
 for(let i=0;i<3;i++)box(12.02,1.2,-30.1+i*2.2,.06,1.25,2.05,0x8fc0f2,'glow');box(12.02,2.6,-27.9,.06,.9,6.6,0x8fc0f2,'glow');
 cyl(17.4,0,-27.6,1.3,.9,0x2b3138);cyl(17.4,.9,-27.6,1.35,.06,C.blue,'glow');for(let i=0;i<16;i++){const q=i/16*6.283;sph(17.4+.6*Math.cos(q),1.5+.4*Math.sin(q*2),-27.6+.6*Math.sin(q),.09,0x6fb0f5,'holo')}sph(17.4,1.6,-27.6,.42,0x4f8df0,'holo');
 for(let i=0;i<4;i++)rack(22.6,-30.6+i*1.5);desk(20,-25.9,3.2,2);for(const x of[13.2,15.2,17.2,19.2])box(x,.013,-24.7,.9,.012,.3,0xe8c84a);box(17.7,4.45,-27.9,.3,.05,6,0xbfd9ff,'glow')}person(13.5,-29);person(22,-28.8);bench(17.5,-17,7);desk(17,-12,5,2);person(21,-12);
// 0 atrium
{const P=Math.PI;
 cyl(0,0,5,4.5,.2,C.w);cyl(0,.2,5,3.7,.2,C.w);tor(0,.02,5,4.56,.04,P2,0,C.blue,1,M.glow);tor(0,.41,5,3.72,.035,P2,0,C.blue,1,M.glow);cyl(0,.4,5,2.5,.05,0x2b3440);
 // 짙은 유리 원통 속에 줄무늬 홀로그램이 선다
 zmesh(new T.CylinderGeometry(2.4,2.4,6.5,64,1,true),Object.assign(zmat(0x152131,{transparent:true,opacity:.8,depthWrite:false,roughness:.15,metalness:.4}),{side:T.FrontSide}),0,3.7,5).renderOrder=-1;
 for(let k=0;k<4;k++){const t=k*P2+P2/2;cyl(2.42*Math.sin(t),.4,5+2.42*Math.cos(t),.05,6.5,0x2a3036,'metal')}
 human(0,.45,5,3,0x4f97f3,'holo');
 tor(0,7.3,5,3.05,.2,P2,0,0xd5d9dd,2.4);tor(0,6.95,5,2.75,.06,P2,0,C.blue,1,M.glow);tor(0,7.68,5,3.3,.05,P2,0,C.blue,1,M.glow);
 for(const x of[-2.2,2.2])cyl(x,7.9,5,.025,26.4,C.ti,'metal');
 // 은색 원기둥이 꼭대기 천창까지 오른다
 for(const x of[-16.5,16.5])for(const z of[-2.5,5,12.4]){cyl(x,0,z,.5,34.3,0xd3d7db,'metal');cyl(x,0,z,.62,.12,C.ti,'metal')}
 // 바닥의 파란 빛줄
 for(const s of[-1,1])for(const[a,b,c,d]of[[3.6,8.3,11,14],[3.4,1.6,12,-3.4]]){const dx=s*(c-a),dz=d-b;box(s*(a+c)/2,.005,(b+d)/2,.1,.02,Math.hypot(dx,dz),C.blue,'glow',Math.atan2(dx,dz))}
}
// 안내 데스크
for(let i=0;i<7;i++){const a=(i-3)*.31,x=10.5+3.6*Math.sin(a),z=3.2+3.6*Math.cos(a);box(x,0,z,1.2,1.05,.75,0xf4f4f2,'wall',a);box(x,1.05,z,1.28,.06,.95,0xf7f7f5,'wall',a);box(x+.39*Math.sin(a),.2,z+.39*Math.cos(a),1.24,.05,.02,C.blue,'glow',a)}
for(const x of[9.6,11.4]){const z=6.6;box(x,1.12,z,.75,.45,.05,C.dk);box(x,1.15,z-.03,.68,.38,.02,0x9cc5ee,'glow')}box(10.5,0,2.6,5,2.6,.3,0x24384f);plant(18,8.4);for(const s of[-1,1]){ztree(s*13,10.9);box(s*8.6,0,10.9,3.2,.42,1,C.w);box(s*8.6,.42,10.9,3.3,.08,1.1,0xb08a62)}
// 보안 검색대
for(const x of[-1.25,1.45])box(x,0,14.3,.18,2.25,.5,0x3a4652,'metal');box(.1,2.25,14.3,2.9,.22,.5,0x3a4652,'metal');box(.1,2.3,14.56,.6,.1,.02,0x4fd07a,'glow');
box(4.2,0,14.4,1.5,.75,3,0x59616a,'metal');box(4.2,.75,14.4,1.4,.75,1.4,0xdfe3e6);box(4.2,.76,14.4,1,.5,1.42,C.dk);box(5.2,.75,14.9,.06,.6,.6,C.dk);box(5.24,.82,14.9,.02,.46,.5,0x9cc5ee,'glow');
for(const[a,b]of[[-23.5,-1.34],[1.54,23.5]]){const c=(a+b)/2,l=b-a;box(c,.12,14.3,l,2.3,.06,C.gl,'glass');box(c,0,14.3,l,.12,.2,0x3a4652,'metal');box(c,2.42,14.3,l,.1,.16,0x3a4652,'metal');box(c,1.15,14.3,l,.1,.08,C.blue,'glow');const n=Math.round(l/2.2);for(let i=0;i<=n;i++)box(a+l*i/n,0,14.3,.1,2.5,.14,0x3a4652,'metal')}for(const x of[-1.25,1.45])box(x,0,13.4,.12,1.1,1.6,C.ti,'metal'),box(x,1.1,13.4,.16,.06,1.64,C.blue,'glow');
for(const[x,z]of[[-21.5,17.5],[21.5,17.5],[21.5,-5.5]])plant(x,z);
for(let i=0;i<22;i++){const x=(rnd()-.5)*38,z=-6+rnd()*24;if(Math.hypot(x,z-5)>5.5&&!(x<-6&&z<2))person(x,z)}for(let i=0;i<5;i++)person(-6+i*3,22.5+rnd()*3);
for(const x of[-18,18])plant(x,26.2);box(0,.005,21.2,.12,.02,13,C.blue,'glow');shaft(5.2);well(0);vip(0);
wcs(27.6);
// instancing
const m4=new T.Matrix4(),q=new T.Quaternion(),Y=new T.Vector3(0,1,0),col=new T.Color();
const flush=()=>{AL.push(L);for(const k in L){const mt=k.slice(1),im=new T.InstancedMesh(G[k[0]],M[mt],L[k].length);L[k].forEach(([x,y,z,w,h,d,c,r],i)=>{q.setFromAxisAngle(Y,r);m4.compose(new T.Vector3(x,y+h/2,z),q,new T.Vector3(w,h,d));im.setMatrixAt(i,m4);im.setColorAt(i,col.setHex(c))});im.castShadow=mt=='wall'||mt=='metal';im.receiveShadow=mt!='glow'&&mt!='holo';im.frustumCulled=false;root.add(im)}};flush();


// ========== 2층 ==========
const lights=n=>{const y=FL[n]+4.56;for(const s of[-1,1]){const[X1,z0,z1]=wingOf(n,s);for(let z=z0+3;z<z1-1;z+=5)for(let x=32;x<X1-2;x+=8)box(s*x,y,z,4.6,.04,.22,0xffffff,'glow');for(let z=z0+3;z<z1-2;z+=6)box(s*26,y,z,.25,.04,4,0xffffff,'glow')}
 for(let x=-18;x<=18;x+=9)for(const z of n<2?[-31,-24,-16,-11]:[-26,-19,-11])box(x,y,z,5,.04,.3,0xffffff,'glow')};
const up=new T.Group();scene.add(up);const F2=5.2;L={};root=up;lights(0);
// 바닥(=1층 천장)
for(const[x0,x1,z0,z1]of[[-54,-24,-36,28],[24,54,-36,28],[-24,24,-36,-8]])fbox((x0+x1)/2,4.7,(z0+z1)/2,x1-x0,.42,z1-z0,0xeceeef);
for(let x=-54;x<54;x+=3)for(let z=-36;z<28;z+=4){const u=x+1.5,v=z+2;if(Math.abs(u)>24||v<-8){const n=Math.floor(200+rnd()*8);fbox(u,5.12,v,2.96,.08,3.96,n<<16|n<<8|n-3)}}
const nSlab=AL.length;flush();for(const c of up.children)c.castShadow=false;const slabN=up.children.length;
L={};Y0=F2;
const rail=(ax,at,a,b)=>{const c=(a+b)/2,l=b-a;for(const[y,h,w,col,m]of[[0,1.05,.05,C.gl,'glass'],[1.05,.07,.12,C.ti,'metal'],[0,.1,.14,C.ti,'metal']])ax=='x'?box(c,y,at,l,h,w,col,m):box(at,y,c,w,h,l,col,m)};
const edge=(xs,n,zr)=>{rail('x',-8,xs,4);rail('x',-8,8,18.4);rail('x',-8,21.2,24);rail('z',21.2,-8,-4);rail('x',-4,18.4,21.2);box(19.8,-.45,-6,2.8,.45,4,0xe6e6e3);
 {rail('z',4,-8,-4);rail('x',-4,4,8);box(6,-.45,-6,4,.45,4,0xe6e6e3)}rail('z',24,-8,0);rail('z',24,6,zr);shaft(FL[n+1]-FL[n],1);well(n);vip(n)};
rail('z',-24,2,20);edge(-18.9,1,20);
for(const s of[-1,1]){const X=x=>s*x,xr=(a,b)=>s<0?[-b,-a]:[a,b];
 wall('z',s*24,20,28);
 wall('z',X(28),-36,28,{glass:1,fr:1,doors:[[12,3.4],[-9,3.4]]});wall('x',-4,...xr(28,54),{doors:[[X(31),2.4]]});
 }wcs(27.6);
wall('x',-35.88,-54,54,{t:.2});box(0,-.5,20,48,1.9,.1,C.gl,'glass');
const chairY=(x,z,a)=>{cyl(x,0,z,.06,.45,C.dk);cyl(x,.45,z,.3,.1,C.seat);box(x+.28*Math.sin(a),.5,z+.28*Math.cos(a),.46,.45,.08,C.seat,'wall',a)};
const table=(x,z,n=4,rr=.75)=>{cyl(x,.72,z,rr,.06,C.w);cyl(x,0,z,.07,.72,C.ti,'metal');cyl(x,0,z,.4,.04,C.ti,'metal');for(let i=0;i<n;i++){const a=i/n*6.283+.785;const u=x+(rr+.45)*Math.sin(a),v=z+(rr+.45)*Math.cos(a);chairY(u,v,a);if(wr()<.22)work(u,v,null,a)}};
const sofa=(x,z,w,a,c=0x6f8699)=>{const s=Math.sin(a),k=Math.cos(a);box(x,.12,z,w,.36,1,c,'wall',a);box(x+.42*s,.45,z+.42*k,w,.5,.2,c,'wall',a)};
// 라이브러리 (좌측 앞)
const BK=[0x8fa3b5,0xc9b79a,0x5d7387,0xb5695a,0xd9d2c4,0x7d9175];
const shelf=(x,z,l)=>{box(x,0,z,.9,.15,l,0xcdb793);box(x,2.15,z,.9,.08,l,0xcdb793);for(const s of[-1,1])box(x,0,z+s*l/2,.9,2.2,.08,0xcdb793);box(x,.1,z,.06,2.1,l,0xbfa985);
 for(let y=.15;y<2;y+=.67){box(x,y+.6,z,.88,.05,l,0xcdb793);for(let q=-l/2+.2;q<l/2-.25;q+=.36)if(rnd()<.9)for(const s of[-1,1])box(x+s*.22,y+.02,z+q,.32,.36+rnd()*.18,.32,BK[Math.floor(rnd()*6)])}};
for(let i=0;i<5;i++)shelf(-34-i*4,3,9);
for(let i=0;i<3;i++){box(-36-i*6.5,.72,16,4.6,.08,1.5,0xd9c6a3);for(const s of[-1,1])box(-36-i*6.5+s*2.1,0,16,.1,.72,1.3,C.dk,'metal');for(let k=-1;k<2;k++){chairY(-36-i*6.5+k*1.4,17.2,0);chairY(-36-i*6.5+k*1.4,14.8,Math.PI);if((i+k)%2)sit(-36-i*6.5+k*1.4,17.2);else sit(-36-i*6.5+k*1.4,14.8,null,Math.PI)}}stand(-32,9.5,Math.PI/2,0x5d7387);stand(-40,8.6,0,0x5d7387);
for(let i=0;i<3;i++){sofa(-36-i*6.5,24.5,3,0);table(-36-i*6.5,22.6,0,.6)}plant(-51.5,25);
// 카페 (좌측 뒤)
box(-41,0,-33,14,1.05,.9,0xd9c6a3);box(-41,1.05,-33,14.2,.07,1.1,C.dk);box(-41,0,-35.4,14,2.4,.6,0xe5ddcf);for(let i=0;i<9;i++)cyl(-47+i*1.5,1.12,-33,.14,.3+rnd()*.2,[0xb5695a,C.ti,0x5d7387][i%3]);for(let i=0;i<8;i++){cyl(-46.5+i*1.6,0,-31.7,.06,.7,C.dk);cyl(-46.5+i*1.6,.7,-31.7,.24,.1,0xcdb793)}
for(let i=0;i<4;i++)for(let k=0;k<3;k++)table(-34-i*5,-27+k*5.5,4);sofa(-52.6,-20,4,-Math.PI/2,0xb5896a);sofa(-52.6,-12,4,-Math.PI/2,0xb5896a);plant(-52,-30);plant(-30.5,-33.5);
for(const x of[-44,-40.5,-37])stand(x,-34.2,Math.PI,0x4a3225);
// 강당 (우측 앞)
stand(50.6,12,Math.PI/2,0x24384f,{y:.45});for(let k=0;k<6;k++)for(let i=0;i<10;i++)if(wr()<.3)sit(33.55+k*2,3.2+i*1.6+(i>4?2.4:0),null,-Math.PI/2);
box(50.5,0,12,5,.45,18,0xd9c6a3);box(53.3,.9,12,.1,3.2,13,0x24384f);box(53.2,1,12,.04,3,12.6,0x8fc0f2,'glow');box(49.4,.45,5.4,.7,1.1,.7,C.dk);
for(let k=0;k<6;k++)for(let i=0;i<10;i++){const z=3.2+i*1.6+(i>4?2.4:0);box(33.5+k*2,0,z,.9,.45,1,0x3f5a75);box(33.1+k*2,.45,z,.16,.6,1,0x3f5a75)}
// 전시 갤러리 (우측 뒤)
for(let i=0;i<4;i++)for(let k=0;k<3;k++){const x=34+i*5,z=-30+k*8;box(x,0,z,1.3,.9,1.3,C.w);const q=(i+k)%4;if(q==0)sph(x,.95,z,.5,0x4f97f3);else if(q==1){const g=tor(x,1.5,z,.5,.1,0,i,0xb9c2ca)}else if(q==2)box(x,.95,z,.6,.9,.6,0xd8a05a,'wall',.6);else cyl(x,.9,z,.3,1,0x5d7387,'metal')}
for(let i=0;i<5;i++){box(32+i*4.6,1,-35.7,3.2,2,.1,C.dk);box(32+i*4.6,1.1,-35.63,3,1.8,.04,[0x8fb3d9,0xd8a05a,0x7d9175,0xb5695a,0x5d7387][i])}box(43,0,-9.5,5,.45,1.1,0xcdb793);
stand(31,-12,-Math.PI/2,0x24384f);stand(43,-18.5,0,0x24384f);
// 회의실·라운지·연구 오피스 (가운데 뒤)
wall('x',-13,-28,28,{glass:1,doors:[[0,5],[-18,3],[18,3]]});for(const s of[-1,1])wall('z',s*10,-36,-13,{glass:1});
box(-19,.72,-25,10,.08,2.6,C.w);for(const s of[-1,1])box(-19+s*3.6,0,-25,.3,.72,1.6,C.ti,'metal');for(let i=0;i<6;i++){chairY(-23+i*1.6,-23.1,0);chairY(-23+i*1.6,-26.9,Math.PI);i%2?sit(-23+i*1.6,-23.1):sit(-23+i*1.6,-26.9,null,Math.PI)}box(-19,1,-35.6,7,2.2,.08,C.dk);box(-19,1.05,-35.54,6.8,2.1,.03,0x8fc0f2,'glow');
for(const z of[-19,-30])for(const a of[1,3])sofa(3.2*Math.sin(a*1.5708),z+3.2*Math.cos(a*1.5708),3,a*1.5708);for(const z of[-19,-30]){cyl(0,0,z,.9,.4,C.w)}plant(-8,-34);plant(8,-34);
for(let k=0;k<3;k++)for(let i=0;i<3;i++)desk(14.5+i*5,-31+k*5,4,3);cab(19,-35.4,12);
flush();
// ========== 3~6층 ==========
const ups=[null,up],slab=up.children.slice(0,slabN);
const bed=(x,z,c=0x8fb3d9)=>{box(x,.15,z,1.15,.3,2.15,C.w);box(x,.45,z,1.05,.18,2.05,c);box(x,.63,z-.72,.75,.12,.42,0xffffff)};
const tree=(x,z,h=3.4)=>{cyl(x,0,z,.9,.5,0xcdb793);cyl(x,.5,z,.12,h*.6,0x8a745c);for(let i=0;i<6;i++)sph(x+(rnd()-.5)*1.4,h*.5+rnd()*h*.4,z+(rnd()-.5)*1.4,.6+rnd()*.35,[0x7fa865,0x8fb674,0x719a5b][i%3])};
const arm=(x,z,s)=>{cyl(x,0,z,.5,.5,0xe8e9ea);cyl(x,.5,z,.18,1.1,0xf0a040,'metal');sph(x,1.65,z,.22,C.dk);box(x,1.6,z+s*.6,.2,.2,1.2,0xf0a040,'metal');sph(x,1.7,z+s*1.2,.17,C.dk);box(x,1.05,z+s*1.2,.12,.6,.12,C.dk,'metal')};
const screen=(x,z,w=3,c=0x8fc0f2,a=0)=>{box(x,.9,z,w,1.9,.1,C.dk,'wall',a);box(x+.07*Math.sin(a),1,z+.07*Math.cos(a),w-.2,1.7,.04,c,'glow',a)};
const tread=(x,z)=>{if(wr()<.6)stand(x,z+.1,0,null,{y:.22,k:'run'});box(x,0,z,1,.22,2.1,C.dk);for(const s of[-1,1])box(x+s*.48,.2,z-.9,.07,1.2,.07,C.ti,'metal');box(x,1.3,z-.9,1,.35,.06,0x9cc5ee,'glow')};
const grow=(x,z,l)=>{for(const y of[.3,1.1,1.9]){box(x,y,z,1.1,.08,l,C.w);box(x,y+.68,z,.5,.04,l-.2,0xffe6f4,'glow');for(let q=-l/2+.4;q<l/2;q+=.75)sph(x+(rnd()-.5)*.4,y+.05,z+q,.22+rnd()*.12,[0x6fa055,0x86b565,0x4f8048][Math.floor(rnd()*3)])}for(const s of[-1,1])box(x,0,z+s*l/2,1.1,2.7,.08,C.ti,'metal')};
const ring=(x,z)=>{cyl(x,0,z,1.9,.14,C.w);tor(x,1.1,z,.75,.06,Math.PI/2,0,C.dk);for(const s of[-1,1])box(x+s*.75,.14,z,.1,.95,.1,C.dk,'metal');box(x,1,z-2.1,2.6,1.5,.05,0x8fb8f0,'holo');box(x,.15,z,.9,.02,.9,C.blue,'glow')};
const printer=(x,z)=>{box(x,0,z,1.4,.8,1.2,C.w);for(const a of[-1,1])for(const b of[-1,1])box(x+a*.6,.8,z+b*.5,.08,1.3,.08,C.dk,'metal');box(x,2.05,z,1.4,.12,1.2,C.dk);box(x,.8,z,1.1,.05,.9,C.dk);cyl(x,.85,z,.22,.2+rnd()*.5,[0xf0a040,0x5aa2ff,0x7d9175][Math.floor(rnd()*3)])};
const dna=(x,z)=>{cyl(x,0,z,1.4,.4,C.w);for(let i=0;i<26;i++){const a=i*.42,y=.6+i*.13;for(const s of[0,Math.PI])sph(x+.7*Math.cos(a+s),y,z+.7*Math.sin(a+s),.13,s?0x5aa2ff:0xf0a040);box(x,y+.1,z,1.3,.05,.05,C.ti,'metal',-a)}};
const grid=(x0,x1,dx,z0,z1,dz,fn)=>{let i=0;for(let x=x0;x<=x1+.01;x+=dx)for(let z=z0;z<=z1+.01;z+=dz)fn(x,z,i++)};
const TINT=[,,[0xe3e6ea,0xdfe8ea,0xe9e6df,0xe2eadc,0xdfe2ee],[0xe6eef0,0xe4e4ee,0xe9e3d8,0xe6e2e8,0xe6e6e2],[0xc9d8b6,0xe3d8c6,0xe8dccb,0xdde2e8,0xd8dee8],[0xdde3e2,0xd5e4ec,0xe9e0d3,0xddd2c4,0xd6d9e6]];
// 방: [좌앞, 좌뒤, 우앞, 우뒤, 가운데]
const ROOM=[,,[
 ()=>{grid(-46,-33.5,4.2,0,0,1,(x,z)=>{bed(x,z);tor(x,.9,z-.3,1,.1,0,0,C.w);screen(x,z-2.4,1.4)});grid(-46,-33.5,4.2,15,15,1,(x,z)=>{bed(x,z,0xb9a8d8);tor(x,.9,z-.3,1,.1,0,0,C.w);screen(x,z-2.4,1.4)});desk(-38,7.4,4,3);desk(-44,7.4,4,3);plant(-47.5,18)},
 ()=>{for(const x of[-34.5,-42]){tor(x,1.4,-27,1.25,.42,0,0,0xf3f4f5,1.6,M.wall);box(x,0,-27,2.6,.4,1.5,C.w);box(x,.85,-25.4,.8,.14,4.2,0xe1e5e8);box(x,0,-24.8,.5,.85,1.8,C.ti,'metal')}cyl(-40,0,-13,2,.5,C.w);cyl(-40,.5,-13,1.7,.05,C.blue,'glow');for(let i=0;i<46;i++){const a=rnd()*6.28,b=rnd()*3.14;sph(-40+1.3*Math.cos(a)*Math.sin(b),2+.95*Math.cos(b),-13+1.05*Math.sin(a)*Math.sin(b),.2+rnd()*.14,[0x62a4f5,0x8fc0ff,0x4f8df0][i%3],'holo')}grid(-46,-35,5.5,-18.5,-18.5,1,(x,z)=>desk(x,z,4,3));bench(-45.5,-8,5.4)},
 ()=>{box(41,.3,12,15,.5,1.4,C.dk);box(41,.8,12,15,.06,1.2,0x59616a,'metal');for(let i=0;i<7;i++)box(35+i*2,.86,12,.7,.5,.7,[0xd8a05a,C.w,0x8fb3d9][i%3]);for(const x of[36,40,44,47])for(const s of[-1,1])arm(x,12-s*2.2,s);grid(36,46,5,2,2,1,(x,z)=>bench(x,z,4.2));for(const x of[34,48])cab(x,-3.2,2.6);for(const x of[38,42,45.5])stand(x,8.4,Math.PI,0xf0a040);for(const x of[38,42.5])stand(x,15.6,0,0xf0a040)},
 ()=>{grid(34,47,3.2,-20,-20,1,(x,z)=>grow(x,z,16));for(const[x,z]of[[35.6,-14],[38.8,-22],[42,-16],[45.2,-25]])stand(x,z,Math.PI/2,0x6f9a55);tree(36,-8);tree(41,-8);tree(46,-8);desk(43,-30.5,5,3)},
 ()=>{grid(-18,18,9,-22,-22,1,ring);for(const x of[-18,-9,9])stand(x,-22,0,null,{y:.14});for(const x of[-13.5,4.5])stand(x,-19.5,0,0x24384f);for(const s of[-1,1])sofa(s*8,-16,4,s>0?Math.PI:Math.PI,0x7a86b8)}
],[
 ()=>{grid(-46,-34,4,1,17,8,(x,z)=>{if(z>6&&z<12)return;bed(x,z,0xbfe0dc);box(x+1.6,0,z-.8,.5,.8,.5,C.w);screen(x,z-1.7,1.2);box(x+2,.1,z,.04,2.1,2.4,0xbfdcd8)});desk(-47,9,3,2);for(const[x,z]of[[-44,3],[-36,3],[-40,14.6],[-44,18.4]])stand(x,z,z>10?Math.PI:0,0xffffff);for(const x of[-41,-34])stand(x,9,Math.PI/2,0x8fd0c8)},
 ()=>{dna(-39,-12);grid(-45.5,-34.5,5.5,-18,-18,1,(x,z)=>bench(x,z,4.4));grid(-45.5,-34.5,5.5,-23,-23,1,(x,z)=>bench(x,z,4.4));for(let i=0;i<7;i++)rack(-33-i*2.2,-31);desk(-46,-9,4,2)},
 ()=>{grid(34,48,3.5,16.5,16.5,1,printer);grid(34,48,3.5,0,0,1,printer);stand(37.5,14.8,Math.PI);stand(44.5,1.6,0);for(const x of[38,44.5]){box(x,.8,7.5,4.6,.1,2,0xd9c6a3);for(const s of[-1,1])box(x+s*2,0,7.5,.2,.8,1.8,C.dk);for(let k=-1;k<2;k++){chairY(x+k*1.5,9.2,0);chairY(x+k*1.5,5.8,Math.PI);k?sit(x+k*1.5,9.2):sit(x,5.8,null,Math.PI)}for(let k=0;k<4;k++)box(x-1.5+k,.9,7.4+rnd()*.4,.3,.15+rnd()*.3,.3,BK[k])}},
 ()=>{stand(42,-19.9,0,0x2b3138);stand(47,-19.9,0,0x2b3138);stand(43.6,-25.6,Math.PI,0xd8a05a);box(42,0,-31.6,12,3.6,.2,0x58b368);box(42,0,-28.5,12,.12,6,0x58b368);for(const x of[37,42,47]){cyl(x,0,-21,.06,1.4,C.dk);box(x,1.4,-21,.4,.35,.8,C.dk);box(x,.02,-21,.9,.04,.9,C.dk)}sofa(40,-28,3,0,0xc98a6a);sofa(44.5,-28,3,0,0xc98a6a);desk(37,-12,5,4);desk(45,-12,5,4);for(const x of[35,49]){cyl(x,0,-25,.06,2.6,C.dk);box(x,2.6,-25,1,.7,.3,0xfff6e0,'glow')}},
 ()=>{grid(-20,20,8,-25,-19,6,(x,z)=>desk(x,z,5,4));cab(-18,-29,10);cab(18,-29,10);plant(-25,-27);plant(25,-27)}
],[
 ()=>{ // 스카이 가든 자리도 숙소: 세 줄의 복도 양쪽에 방 넷씩, 방마다 도어록
  const xs=[-33.55,-37.3,-41.05,-44.8],id=b=>Object.fromEntries(xs.map((x,i)=>[x,b+i])),D=5.45;box(-46.5,0,16.85,.1,4.5,41.7,0xe9e2d6);box(-30,.005,16.85,3.4,.02,41.6,0xd9d2c4);
  for(let k=0;k<3;k++){const s0=-4+k*13.9,c0=s0+D,c1=c0+3;
   wall('x',c0,-46.8,-31.67,{doors:xs.map(x=>[x,1.2]),lock:id(517+k*8),sw:1,t:.25});wall('x',c1,-46.8,-31.67,{doors:xs.map(x=>[x,1.2]),lock:id(521+k*8),sw:-1,t:.25});if(k)box(-39.24,0,s0,15.1,4.5,.1,0xe9e2d6);
   for(const x of[-31.67,-35.42,-39.17,-42.92])for(const[a,b]of[[s0,c0],[c1,s0+13.9]])wall('z',x,a,b,{t:.2});
   for(const[z0,sd]of[[s0,1],[c1,-1]]){const z=z0+D/2;box(-39.2,4.46,z,15.2,.1,D,0xe6e6e3);xs.forEach((x,i)=>{const w=z-sd*.7;box(x,.005,z,3.5,.02,D-.4,0xcdb793);bed(x-1.1,w,[0x7d9175,0xb9a8d8,0x8fb3d9,0xd8a05a][(i+k)%4]);box(x+1.25,0,w,.8,.75,1.4,0xcdb793);box(x+1.5,.95,w,.06,.5,.8,C.dk);box(x+1.46,.98,w,.02,.44,.72,0x9cc5ee,'glow');chairY(x+.5,w,-Math.PI/2);box(x+1.35,0,z+sd*1.9,.6,2.2,.9,0xe5ddcf);box(x,4.36,z,2.4,.04,.2,0xfff6e0,'glow')})}}
  plant(-29.6,36);plant(-29.6,-2.6)},
 ()=>{ // 숙소: 불투명 벽 + 방마다 도어록
  const xs=[-33.55,-37.3,-41.05,-44.8],id=b=>Object.fromEntries(xs.map((x,i)=>[x,b+i]));
  wall('x',-23.6,-46.8,-31.67,{doors:xs.map(x=>[x,1.2]),lock:id(501),sw:1,t:.25});wall('x',-20.6,-46.8,-31.67,{doors:xs.map(x=>[x,1.2]),lock:id(505),sw:-1,t:.25});wall('x',-14.8,-46.8,-31.67,{t:.25});
  for(const x of[-31.67,-35.42,-39.17,-42.92])for(const[a,b]of[[-29.5,-23.6],[-20.6,-14.8]])wall('z',x,a,b,{t:.2});box(-46.5,0,-22,.1,4.5,15,0xe9e2d6);box(-37.5,0,-29.35,18,4.5,.1,0xe9e2d6);
  xs.forEach((x,i)=>{for(const[z,s]of[[-26.6,1],[-17.6,-1]]){box(x,.005,z,3.5,.02,5.5,0xcdb793);bed(x-1,z-.9,[0x8fb3d9,0xd8a05a,0x7d9175,0xb9a8d8][i]);box(x+1.2,0,z+s*-.6,.9,.75,1.7,0xcdb793);box(x+1.45,.95,z-s*.6,.06,.5,.8,C.dk);box(x+1.25,0,z+s*1.8,.8,2.2,1.2,0xe5ddcf);box(x-.2,.75+.0,z-1.8,.4,.04,.4,0xcdb793);box(x,4.36,z,2.4,.04,.2,0xfff6e0,'glow')}});
  box(-41.1,4.46,-26.5,11.2,.1,5.8,0xe6e6e3);box(-39.2,4.46,-17.7,15.2,.1,5.8,0xe6e6e3);
  wall('x',-10.5,-46.8,-31.67,{doors:xs.map(x=>[x,1.2]),lock:id(509),sw:1,t:.25});wall('x',-8.2,-46.8,-31.67,{doors:xs.map(x=>[x,1.2]),lock:id(513),sw:-1,t:.25});
  for(const x of[-31.67,-35.42,-39.17,-42.92])for(const[a,b]of[[-14.8,-10.5],[-8.2,-4]])wall('z',x,a,b,{t:.2});box(-46.5,0,-9.4,.1,4.5,10.6,0xe9e2d6);
  xs.forEach((x,i)=>{for(const[z,s]of[[-12.65,1],[-6.1,-1]]){const w=z-s*.7;box(x,.005,z,3.5,.02,4,0xcdb793);bed(x-1.1,w,[0xb9a8d8,0x8fb3d9,0xd8a05a,0x7d9175][i]);box(x+1.25,0,w,.8,.75,1.4,0xcdb793);box(x+1.5,.95,w,.06,.5,.8,C.dk);box(x+1.46,.98,w,.02,.44,.72,0x9cc5ee,'glow');chairY(x+.5,w,-Math.PI/2);box(x+1.35,0,z+s*1.35,.6,2.2,.9,0xe5ddcf);box(x,4.36,z,2.4,.04,.2,0xfff6e0,'glow')}});
  for(const z of[-12.65,-6.1])box(-39.2,4.46,z,15.2,.1,4.1,0xe6e6e3);plant(-28.9,-27.5);for(const x of[-35,-42])box(x,4.4,-9.35,4,.05,.2,0xfff6e0,'glow')},
 ()=>{grid(35,51,4,0,12,4,(x,z,i)=>{if(!(x<37&&z==8))table(x,z,4,.8)});box(52.5,0,6,1,1.1,12,0xb59468);box(52.5,1.1,6,1.2,.07,12.2,C.dk);for(let i=0;i<9;i++)cyl(52.5,1.17,1+i*1.2,.12,.35,[0xb5695a,C.ti,0x7d9175][i%3]);plant(34,-2.4);plant(54,14);for(const z of[2.5,6,9.5])stand(53.9,z,Math.PI/2,0xffffff);stand(33.2,6,0,0x24384f);stand(46,14.3,0,0x24384f)},
 ()=>{box(55.45,0,-23,.1,4.5,37.6,0xe6e6e3);box(41.9,0,-41.45,27.4,4.5,.1,0xe6e6e3);box(41.9,4.46,-22.9,27.4,.1,37.4,0xe0e2e4);for(const x of[32,40,48])box(x,4.4,-22,.2,.04,30,0xffffff,'glow');grid(34,50,4,-38,-16,2,(x,z)=>rack(x,z));desk(38,-9,5,4);desk(46,-9,5,4);screen(53.5,-24,8,0x6fb0f5,-Math.PI/2)},
 ()=>{for(let i=-2;i<3;i++){box(i*7,1.25,-29.2,6.6,3.2,.1,C.dk);}box(-5.2,4.46,-21.3,45.4,.1,16.4,0xe0e2e4);for(const x of[-18,-9,0,9])box(x,4.4,-16,5,.04,.25,0xffffff,'glow');for(let k=0;k<2;k++)for(let j=-2;j<2;j++)for(let i=0;i<5;i++)if((i*3+j+k*2+9)%5<3)sit(j*9+(i-2)*1.3,-23.05+k*5,[0xffffff,0x3f6fae,0x56697b,0x8fb3d9][(i+j+k+6)%4]);for(let k=0;k<2;k++)grid(-18,9,9,-24+k*5,-24+k*5,1,(x,z)=>desk(x,z,6.5,5));}
],[
 ()=>{
  // 간부 회의실
  wall('x',17,-46.9,-28);for(let i=1;i<8;i+=2){sit(-35.4,21.4+i*1.6,0x24384f,Math.PI/2);if(i<6)sit(-39.6,23+i*1.6,0x2b3138,-Math.PI/2)}stand(-37.5,35,0,0x24384f);box(-37.5,.005,27.4,17,.03,19,0x2c3a4c);box(-37.5,.72,27,3,.1,14,0x6b4a35);for(const s of[-1,1])box(-37.5,0,27+s*5,2,.72,.5,0x5c3f2d);
  for(let i=0;i<8;i++){chairY(-35.4,21.4+i*1.6,Math.PI/2);chairY(-39.6,21.4+i*1.6,-Math.PI/2);for(const s of[-1,1])box(-37.5+s*.9,.83,21.4+i*1.6,.5,.02,.35,0xf4f4f2)}chairY(-37.5,19.2,Math.PI);screen(-37.5,36.6,7,0x8fc0f2,Math.PI);
  box(-37.5,0,17.6,10,.9,.6,0x5c3f2d);for(let i=0;i<4;i++)cyl(-41+i*2.2,.9,17.6,.16,.4,[0xd0b060,C.ti][i%2],'metal');for(const x of[-41,-34])box(x,1.6,17.3,3,1.6,.08,x<-40?0x8fb3d9:0xd8a05a);box(-37.5,4.2,27,.5,.08,12,0xfff6e0,'glow');plant(-30,36);plant(-45.3,36);plant(-45.3,19)},
 ()=>{box(-39.5,0,-19,10.5,.14,17,0xeef1f2);box(-39.5,.14,-19,9.2,.05,15.6,0x4aa3cf,'metal');for(let i=0;i<3;i++)box(-42+i*2.5,.2,-19,.12,.02,15,0xf4f6f8);for(let i=0;i<4;i++)for(const x of[-32.2]){const z=-25+i*4;box(x,.35,z,2,.12,.8,C.w);box(x-.9,.4,z,.3,.6,.8,C.w);box(x,.0,z,1.6,.35,.6,0xcdb793)}plant(-46,-6);plant(-34,-27.5);desk(-41,-7,3,2)},
 ()=>{ // 경호 본부
  box(41.8,4.46,5.7,27,.1,19.2,0xe0e2e4);for(const x of[34,42,50])box(x,4.4,6,.2,.04,16,0xffffff,'glow');for(const x of[36,43,50])desk(x,10.6,5.4,4);for(const x of[38,46])desk(x,5,5.4,4);screen(43,14.8,8,0x8fc0f2,Math.PI);cab(38,-3.3,9);cab(48,-3.3,9);sofa(31,0,3,-Math.PI/2,0x3a4652);sofa(34.5,0,3,Math.PI/2,0x3a4652);table(32.7,0,0,.5);for(const[x,z]of[[40,1.2],[44,1.2],[48,1.2],[30.5,12]])stand(x,z,0,0x1d2733);plant(53.6,14);plant(30,14.2)},
 ()=>{ // 연구 금고: 시료와 기록을 저온 보관한다
  box(41.8,4.46,-22.9,27,.1,37.4,0xe0e2e4);for(const x of[33,41.5,50])box(x,4.4,-22,.2,.04,32,0xffffff,'glow');for(let k=0;k<3;k++)for(let i=0;i<5;i++){const x=38+k*5,z=-37+i*5;cyl(x,0,z,1.1,.3,C.dk);cyl(x,.3,z,.95,2.5,0xdfe6ea,'metal');cyl(x,1.2,z,.97,.1,C.blue,'glow');cyl(x,2.8,z,.5,.3,C.dk)}for(let i=0;i<8;i++)rack(31,-38+i*3);for(let i=0;i<9;i++)for(let y=0;y<4;y++){box(54.6,.1+y*.8,-38+i*3.4,.8,.74,3,0x9aa1a7,'metal');box(54.18,.4+y*.8,-38+i*3.4,.03,.1,.8,C.blue,'glow')}bench(38,-9.5,5.4);bench(46,-9.5,5.4);desk(50.5,-13,4,3);stand(35.2,-24,Math.PI/2,0xffffff);stand(45.5,-19,-Math.PI/2,0xffffff)},
 ()=>{stand(-4,-17,Math.PI,0x24384f);stand(10,-18,Math.PI/2);stand(11.2,-19,0);box(0,0,-21,40,.04,13,0x2b3550);for(const[x,y,z,q,c]of[[0,1.9,-21,1.5,0xf0b050],[-5,1.5,-22,.4,0xb9a58a],[-8.5,1.7,-19.5,.6,0xd8a05a],[6,1.6,-19.5,.65,0x4f97f3],[9.5,1.4,-23,.45,0xc2603e],[14,1.4,-20,1.2,0xd9b98c],[-14,1.6,-22,1,0xd8c69a],[19,1.7,-22.5,.75,0x7fc4d8]])sph(x,y-q*.5,z,q,c);tor(-14,1.6+0,-22,1.7,.07,Math.PI/2-.3,0,0xcfc0a0);for(let i=0;i<5;i++){cyl([-14,-8.5,0,6,14][i],0,[-22,-19.5,-21,-19.5,-20][i],.08,.8,C.dk)}for(const x of[-22,22])sofa(x,-21,4,x<0?-Math.PI/2:Math.PI/2,0x3f5a75)}
]];
// 층별 구역: 3층 연구 / 4층 의료·제작·체험 / 5층 생활·휴식 / 6층 보안 (보안 시설은 6층에만 둔다)
[ROOM[2][4],ROOM[3][4]]=[ROOM[3][4],ROOM[2][4]];[ROOM[4][4],ROOM[5][4]]=[ROOM[5][4],ROOM[4][4]];
ROOM[4][3]=()=>{ // 5층 피트니스 + 실내 체육관
 wall('x',-20,28,55.5,{glass:1,doors:[[32,2.6]]});grid(38,53,3,-7.5,-7.5,1,tread);for(let i=0;i<5;i++){const x=39+i*3.2;box(x,.35,-14.2,.5,.12,1.7,C.dk);box(x,0,-14.2,.3,.35,1.2,C.ti,'metal');for(const s of[-1,1]){box(x+s*.6,0,-15,.08,1.2,.08,C.dk,'metal');box(x+s*.8,.9,-15,.12,.55,.55,C.dk)}box(x,1.15,-15,1.9,.06,.06,C.ti,'metal')}for(let i=0;i<3;i++)box(33+i*1.8,.02,-16.8,1.1,.04,2.4,[0xd8a05a,0x8fb3d9][i%2]);
 box(43,.004,-31,22,.02,15,0xcf9c66);for(const z of[-38.4,-23.6])box(43,.026,z,21.4,.006,.1,0xffffff);for(const x of[32.3,43,53.7])box(x,.026,-31,.1,.006,14.9,0xffffff);tor(43,.03,-31,1.8,.05,Math.PI/2,0,0xffffff,.1);for(const s of[-1,1]){const x=43+s*10.4;box(43+s*8.2,.022,-31,4.8,.008,4.6,0x3f6fae);cyl(x+s*.5,0,-31,.14,3.4,C.dk,'metal');box(x+s*.1,2.8,-31,1,.12,.12,C.dk,'metal');box(x-s*.4,2.7,-31,.06,1.1,1.8,0xffffff);tor(x-s*.75,2.9,-31,.3,.03,Math.PI/2,0,0xe0662a)}for(const x of[36,40,46,50])box(x,0,-22.2,2.6,.45,.7,0xcdb793);sph(45.2,0,-29.4,.16,0xe0762a);stand(44.6,-29.4,0,0x3f6fae);stand(39,-33,-Math.PI/2,0xffffff);stand(48,-32.5,Math.PI/2,0xd8573f);plant(30,-39.5);plant(54,-39.5)};
ROOM[5][1]=()=>{ // 6층 데이터센터
 box(-46.6,0,-16.8,.1,4.5,25.6,0xe6e6e3);box(-37.4,0,-29.4,18.8,4.5,.1,0xe6e6e3);box(-37.4,4.46,-16.9,18.7,.1,25.4,0xe0e2e4);for(const x of[-32,-38,-44])box(x,4.4,-17,.2,.04,22,0xffffff,'glow');grid(-45,-34,2.75,-27,-13,2,(x,z)=>rack(x,z));desk(-36,-7,5,4);desk(-42.5,-7,5,4);sit(-36.6,-6.05,0x56697b);sit(-42,-6.05,0x3f6fae)};
{const b=ROOM[5][0];ROOM[5][0]=()=>{b(); // 6층 기밀 문서고 + 간부 회의실
 box(-46.6,0,16.8,.1,4.5,41,0xe6e6e3);box(-37.4,4.46,6.5,18.7,.1,20.8,0xe0e2e4);for(const x of[-32,-38,-44])box(x,4.4,6.5,.2,.04,18,0xffffff,'glow');
 for(let i=0;i<4;i++){shelf(-38.6-i*2.2,1.2,7);shelf(-38.6-i*2.2,13.3,5.6)}for(let i=0;i<3;i++)box(-45.8,0,6.4+i*1.3,1.2,1.9,1.2,0x59616a,'metal');
 wall('z',-36.4,-4,17,{doors:[[8,1.7]],lock:{8:'기밀 문서고'},sw:1});
 box(-32.2,.004,6.5,8,.02,20.6,0x2b3138);for(const s of[-1,1])box(-35.4+.2,.02,8+s*1.2,2,.012,.14,0xc0392b);for(let i=0;i<22;i++)box(-31.6,.02,-3.4+i*.92,.5,.014,.46,0xe8c84a);
 for(const[a,b]of[[-3.7,7],[9,16.7]]){const z=(a+b)/2;box(-32.4,0,z,.12,1.15,b-a,0x9fb4c2,'glass');box(-32.4,1.12,z,.16,.07,b-a,C.dk);for(let u=a;u<=b;u+=2)box(-32.4,0,u,.14,1.12,.1,C.dk,'metal')}
 for(const s of[-1,1])box(-32.4,0,8+s*.95,.6,2.5,.16,0x3a4652,'metal');box(-32.4,2.5,8,.6,.3,2.06,0x3a4652,'metal');box(-32.08,2.58,8,.04,.12,1.4,0xff5a4a,'glow');box(-32.4,2.8,8,.2,1.2,4.6,0x3a4652);
 box(-33.9,0,12.4,.9,1.05,4.4,0x24384f);box(-33.9,1.05,12.4,1.05,.06,4.6,0xe9e2d6);for(const z of[11.3,13.5]){box(-34.05,1.11,z,.05,.45,.8,C.dk);box(-34.09,1.14,z,.02,.39,.73,0x9cc5ee,'glow');sit(-35,z,0x24384f,-Math.PI/2);chairY(-35,z,-Math.PI/2)}
 for(const z of[5.9,10.1])stand(-35.6,z,-Math.PI/2,0x1d2733);for(let i=0;i<3;i++)box(-35.9,0,-2.6+i*1.5,.7,2.1,1.4,0x59616a,'metal');screen(-35.9,3.4,2.4,0x8fc0f2,Math.PI/2);sofa(-28.9,1.5,3,Math.PI/2,0x3a4652);plant(-29.2,15.6);
 for(const z of[5.4,10.6]){box(-36.12,0,z,.06,4.4,.5,0xb3261e)}for(let z=-1;z<16;z+=6)box(-34.3,4.4,z,.6,.05,2,0xff8a7a,'glow');
 box(-41,.72,8.2,3,.08,1.4,0x6b4a35);for(const s of[-1,1])box(-41+s*1.2,0,8.2,.12,.72,1.2,C.dk)}}
for(let n=2;n<6;n++){
 const g=root=new T.Group();scene.add(g);ups[n]=g;const y=FL[n],a0=wingOf(n,-1),a1=wingOf(n,1),tint=TINT[n];
 L={};Y0=0;
 for(const[x0,x1,z0,z1]of[[-a0[0],-24,a0[1],a0[2]],[24,a1[0],a1[1],a1[2]],[-24,24,-29.6,-8]])fbox((x0+x1)/2,y-.42,(z0+z1)/2,x1-x0,.36,z1-z0,0xeceeef);
 // 아래층 천장과 조명은 이 층에 붙어 함께 들린다
 const cy=FL[n-1]+4.6,b0=wingOf(n-1,-1),b1=wingOf(n-1,1);
 for(const[x0,x1,z0,z1]of[[-b0[0],-24,b0[1],b0[2]],[24,b1[0],b1[1],b1[2]],[-24,24,n==2?-35.6:-29.6,-8]])if(cy<y-.6||n==2)fbox((x0+x1)/2,cy,(z0+z1)/2,x1-x0,.2,z1-z0,0xf6f7f7);
 lights(n-1);
 for(const[s,x0,x1,z0,z1]of[[-1,-a0[0],-24,a0[1],a0[2]],[1,24,a1[0],a1[1],a1[2]],[0,-24,24,-29.6,-8]])for(let x=x0;x<x1-.1;x+=3)for(let z=z0;z<z1-.1;z+=3){const w=Math.min(3,x1-x),d=Math.min(3,z1-z),cx=x+w/2,cz=z+d/2,ax=Math.abs(cx);
  const c=new T.Color(ax>28?tint[(s<0?0:2)+(cz>-4?0:1)]:cz<-13?tint[4]:0xdfe0de).multiplyScalar(.82+rnd()*.03);fbox(cx,y-.06,cz,w-.04,.06,d-.04,c.getHex())}
 flush();const k0=g.children.length;slab.push(...g.children);
 L={};Y0=y;edge(-18.9,n,Math.min(20,a1[2]));rail('z',-24,2,20);
 for(const s of[-1,1]){const X=x=>s*x,w=wingOf(n,s),xr=(p,q)=>s<0?[-q,-p]:[p,q];if(n==4&&s<0){wall('z',X(28),w[1],-4,{doors:[[-9,3.4]],solid:1});wall('z',X(28),-4,w[2],{doors:[[8,3.4]],solid:1})}else if(n==5&&s>0){wall('z',28,w[1],-4,{doors:[[-9,3.4]],solid:1});wall('z',28,-4,w[2],{doors:[[8,3.4]],solid:1})}else if(n==5){wall('z',-28,w[1],17,{doors:[[8,3.4],[-9,3.4]],solid:1});wall('z',-28,17,w[2],{doors:[[27,3]],solid:1})}else wall('z',X(28),w[1],w[2],{glass:1,fr:n<4,doors:[[8,3.4],[-9,3.4]]});wall('x',-4,...xr(28,w[0]),{doors:n==5&&s>0?[]:[[n==4&&s<0?-29.9:X(31),2.4]],solid:n==5||n==4&&s<0});
  for(let z=w[1]+4;z<w[2];z+=9)box(X(w[0]-.5),0,z,.7,WH,.7,C.w)}wcs(a0[2],a1[2]);
 if(n==5){wall('x',-13,-28,24,{doors:[[0,3.4]],solid:1});wall('x',-13,24,28,{doors:[[25.9,1.7]],lock:{25.9:'임원 구역'},sw:1});wall('z',17.55,-29.5,-13,{t:.3});exec(6.18);box(23.2,.005,-23.4,2.4,.02,11.6,0x6a1f2a);box(25.9,.005,-15.9,2.4,.02,5.4,0x6a1f2a);box(24.55,.005,-17.4,5.1,.02,2.4,0x6a1f2a);for(const x of[24.7,27.1])box(x,0,-14.6,.2,2.3,.5,0x3a4652,'metal');box(25.9,2.3,-14.6,2.6,.22,.5,0x3a4652,'metal');box(25.9,2.36,-14.86,.6,.1,.02,0x4fd07a,'glow');sofa(18.6,-19,3.4,-Math.PI/2,0x3a2f2a);plant(18.8,-15);for(const z of[-16,-21,-26])box(27.5,0,z,.3,4.5,.6,0x5c3f2d);box(17.78,0,-19.3,.08,4.5,12,0x5c3f2d)}else wall('x',-13,-28,28,{glass:1,doors:[[0,5],[-18,3],[18,3]]});
 wall('x',-29.6,-24.2,24.2,{t:.3});for(const s of[-1,1]){const z=wingOf(n,s)[1];if(z<-31){sofa(26*s,z+(z<-40?4.2:2),2.6,0,0x7a8fa3);if(z<-40){table(26,z+2.2,0,.5);sofa(26,z+6.4,2.6,Math.PI,0x7a8fa3);plant(24.9,z+1)}}}
 for(const f of ROOM[n])f();
 flush();
}
  const W=0x5c3f2d,P=Math.PI,GD=0xd0b060,RD=0x6a1f2a,AR=[0x35506b,0x6b4a35,0x47593f,0x5d4650],st=0x8d949b,disc=(x,y,z,w,h,d,c)=>put('s','metal',x,y,z,w,h,d,c);
  const pic=(x,y,z,w,h,ax,i,d=1)=>{ax?(box(x,y,z,.06,h,w,GD),box(x+.04*d,y+.08,z,.04,h-.16,w-.16,AR[i%4])):(box(x,y,z,w,h,.06,GD),box(x,y+.08,z+.04*d,w-.16,h-.16,.04,AR[i%4]))};
  const rug=(x,z,w,d,c=RD)=>{box(x,.005,z,w,.02,d,c);for(const s of[-1,1]){box(x,.026,z+s*(d/2-.14),w-.2,.006,.07,GD);box(x+s*(w/2-.14),.026,z,.07,.006,d-.2,GD)}};
  const px=(z,a,b)=>{box((a+b)/2,0,z,b-a,1.15,.06,W);box((a+b)/2,1.15,z,b-a,.06,.1,GD)},pz=(x,a,b)=>{box(x,0,(a+b)/2,.06,1.15,b-a,W);box(x,1.15,(a+b)/2,.1,.06,b-a,GD)};
{ // ========== 옥상 정원 ==========
 const g=root=new T.Group();scene.add(g);ups[6]=g;L={};Y0=FL[6];
 const flower=(x,z,w,d)=>{box(x,0,z,w,.45,d,0xb59f80);box(x,.4,z,w-.16,.08,d-.16,0x5a4634);for(let i=0;i<w*d*2.2;i++)sph(x+(rnd()-.5)*(w-.4),.4+rnd()*.15,z+(rnd()-.5)*(d-.4),.14+rnd()*.12,[0x7fa865,0x6f9a55,0xe88aa0,0xf0c050,0xb48ae0,0xffffff][Math.floor(rnd()*6)])};
 const pergola=(x,z,w,d)=>{for(const a of[-1,1])for(const b of[-1,1])box(x+a*w/2,0,z+b*d/2,.2,2.8,.2,0x8a6a4a);for(const b of[-1,1])box(x,2.8,z+b*d/2,w+.6,.2,.16,0x8a6a4a);for(let q=-w/2;q<=w/2+.01;q+=.6)box(x+q,3,z,.1,.14,d+.8,0x9a7a56);for(let i=0;i<w*4;i++)sph(x+(rnd()-.5)*w,2.85+rnd()*.3,z+(rnd()-.5)*d,.16+rnd()*.14,[0x7fa865,0x6f9a55,0xc79ae0][i%3])};
 const lamp=(x,z)=>{cyl(x,0,z,.05,2.6,C.dk);sph(x,2.6,z,.2,0xfff0d0,'glow')};
 // 우측: 정원 광장
 box(41,-.06,6,30,.06,19,0xd9d2c4);box(26.8,-.06,-22,2.4,.06,36,0xd9d2c4);box(51,-.06,-22.5,9,.06,38,0xd9d2c4);box(37,-.06,-37.3,18,.06,8,0xd9d2c4);
 for(const[x,z,w,d]of[[35,11.5,9,6],[49,11.5,9,6],[49,0,9,5],[51,-18,6,26]])box(x,-.02,z,w,.06,d,0x86ad63);
 cyl(41.8,0,5.6,2.4,.5,0xe4e3de);cyl(41.8,.42,5.6,2.15,.1,0x5fb0d8,'metal');cyl(41.8,.4,5.6,.5,.9,0xe4e3de);cyl(41.8,1.3,5.6,1,.14,0xe4e3de);cyl(41.8,1.42,5.6,.85,.05,0x5fb0d8,'metal');sph(41.8,1.5,5.6,.24,0xbfe3f5);
 for(const[x,z]of[[33,13],[37,10.5],[47,13],[51,10.5],[53,14],[47,-.5],[51.5,1],[50,-10],[52.5,-17],[50,-24],[52.5,-30]])tree(x,z,2.8+rnd()*1.1);
 flower(33,-2.4,7,1.6);flower(43,-2.4,6,1.6);flower(36,7.6,5,1.2);flower(47.5,7.6,5,1.2);flower(54.6,5,1.2,7);flower(31,14.6,4,1.2);
 pergola(33.4,2.6,5,4.4);sofa(33.4,4.2,3.6,0,0xc9b79a);sofa(33.4,1,3.6,Math.PI,0xc9b79a);table(33.4,2.6,0,.7);for(const[x,z]of[[39,1.4],[45,2]])table(x,z,4);
 for(const z of[-13,-22,-31])box(48,0,z,.8,.45,3,0xb59f80);for(const[x,z]of[[30,7],[37.4,4.8],[46.4,4.8],[53.5,7],[48,-8],[48,-26],[27.2,-2],[42,12]])lamp(x,z);cyl(54.8,0,-3,.08,1.3,C.dk);box(54.9,1.3,-3,.9,.22,.22,C.dk);
 rail('z',55.6,-41.6,15.6);rail('x',15.6,25.6,55.6);rail('x',-41.6,25.6,55.6);wc(-31.2,-25.1,-1,4);box(-29.2,4,-27.35,4.3,.16,4.8,C.w);
 {const r0=root,l0=L;root=ups[1];L={};Y0=FL[1];
 box(62.6,-.06,3.7,16.8,.06,53.4,0xd9d2c4);for(const[x,z,w,d]of[[66.4,-16.5,8,11],[66.6,0,7.6,14],[58.6,18,7,17],[67.4,20.5,6,12]])box(x,-.02,z,w,.05,d,0x86ad63);for(let z=-21;z<30;z+=3)box(62,-.015,z,1.4,.02,2,0xf0eee8);
 wall('z',53.75,-13.2,-8.8,{doors:[[-11,2.6]],solid:1});box(54,4.6,-11,.5,.5,4.4,C.w);box(55,3,-11,2.4,.12,4,C.ti,'metal');
 rail('x',30.3,54.2,71);rail('z',70.9,-23,30.3);rail('x',-22.9,54.2,71);
 for(const[x,z]of[[68.6,-19],[64.6,-14],[69,-12],[68.8,-4],[65,2.5],[69,5.5],[57,12],[60.4,16.5],[57,21.5],[60,25],[69,17],[66.6,23.5]])tree(x,z,2.5+rnd()*1.1);
 flower(58,-20.5,6,1.4);flower(56,-3,1.3,8);flower(68,11,5,1.4);flower(62.6,28.8,14,1.2);flower(69.6,-8,1.2,3);flower(66,15.4,5,1.1);
 pergola(59.6,5.4,5,4.6);sofa(59.6,7,3.6,0,0xc9b79a);sofa(59.6,3.8,3.6,Math.PI,0xc9b79a);table(59.6,5.4,0,.7);for(const[x,z]of[[65.6,-8],[65.4,9],[64.6,27]])table(x,z,4);for(const z of[-17,-5,20])box(62.9,0,z,.6,.45,2.4,0xb59f80);
 cyl(59,0,-15,1.7,.45,0xe4e3de);cyl(59,.38,-15,1.5,.1,0x5fb0d8,'metal');cyl(59,.4,-15,.35,.8,0xe4e3de);sph(59,1.2,-15,.3,0xbfe3f5);
 for(const[x,z]of[[56,-8],[63.4,-21],[70,0],[63.4,12],[55.6,29],[70,29]])lamp(x,z);for(const x of[57,63,69])box(x,.5,30.25,.06,.3,.06,0xfff0d0,'glow');
 flush();root=r0;L=l0;Y0=FL[6]}
 // 좌측: 하늘 산책로
 box(-36,-.06,21,22,.06,33.6,0x86ad63);box(-27,-.02,19,2.4,.06,37,0xd9d2c4);box(-36,-.02,20,18,.06,2.2,0xd9d2c4);box(-36,-.02,34,18,.06,2.2,0xd9d2c4);box(-44.6,-.02,-2,4.4,.06,55,0xd9d2c4);box(-27.2,-.06,-14,3,.06,30,0xd9d2c4);box(-36,-.06,-26,20,.06,7,0xd9d2c4);
 for(const[x,z]of[[-31,8],[-36,11],[-41,8],[-32,16],[-39,15.5],[-31,25],[-36,28.5],[-41,25],[-33,30],[-39.5,31]])tree(x,z,3+rnd()*1.4);
 pergola(-36,23.6,6,4);box(-36,0,24.6,3.4,.45,.8,0xb59f80);box(-36,0,22.6,3.4,.45,.8,0xb59f80);for(const[x,z]of[[-31,18],[-40,18],[-31,36.4],[-40,36.4],[-31,5.4],[-40,5.4]])flower(x,z,5,1.1);for(const z of[6,14,28,36])lamp(-28.8,z);for(const z of[-18,-8,4])box(-46,0,z,.8,.45,3,0xb59f80);
 rail('z',-46.8,-29.6,37.6);rail('x',37.6,-46.8,-24);rail('x',-29.6,-46.8,-25.4);rail('z',-24.2,26,37.6);
 // 계단실과 엘리베이터 지붕
 { // ---------- 7층 임원 전용층: 뒤쪽 임원실, 앞쪽 대회의실 ----------
  staffed=0;
  fbox(0,-.4,-19.1,48.6,.36,21.2,0xeceeef,[EH]);box(0,-.4,5.6,37.8,.36,28.2,0xeceeef);fbox(-21.7,-.4,-31.5,5.2,.36,3.8,0xeceeef);fbox(0,-.04,-19,48.4,.04,21,0xcfc6b8,[EH]);box(0,-.04,5.6,37.4,.04,28.2,0xcfc6b8);fbox(-21.7,-.04,-31.5,5,.04,3.8,0x2b2230);
  // 바깥 벽
  for(const s of[-1,1]){wall('z',s*24.15,s<0?-33.2:-29.5,-8.5,{t:.2});wall('x',-8.5,...(s<0?[-24.2,-18.7]:[18.7,24.2]),{t:.2});wall('z',s*18.75,-8.5,19.6,{t:.2})}wall('x',-29.5,17.6,24.2,{t:.2});wall('x',-33.2,-24.2,-19.2,{t:.2});wall('z',-19.2,-33.2,-29.6,{t:.2});
  const EX=[-12.9,-.7,11.5];wall('z',17.6,-29.5,-8.7,{doors:[[-10.6,1.7]],lock:{[-10.6]:'임원 구역'},sw:-1});wall('x',-12.8,-19,17.6,{doors:EX.map(x=>[x,1.7]),solid:1});wall('x',-18.2,-19,17.6,{doors:EX.map(x=>[x+3.8,1.6]),solid:1});for(const x of[-6.8,5.4])wall('z',x,-29.5,-12.8,{t:.3});wall('x',-8.7,-18.7,18.7,{doors:[[0,2.8]],solid:1});wall('x',1.5,-18.7,18.7,{doors:[[-8,2.4],[4,2.4]],solid:1});wall('z',8.6,-8.7,1.5,{glass:1,fr:1,doors:[[-3.6,1.8]]});wall('z',-19,-29.5,-8.6);
  // 승강장 홀과 긴 복도
  exec(5.38);rug(22.2,-19,2.4,19.6);rug(-.6,-10.75,35.4,2.3);for(let z=-27;z<-9;z+=3)box(22.2,4.42,z,.9,.04,.9,0xffe2b0,'glow');for(let x=-17;x<17;x+=3.2)box(x,4.42,-10.75,.9,.04,.9,0xffe2b0,'glow');
  pz(23.98,-29.3,-8.7);pz(17.9,-25.5,-11.6);for(const z of[-24,-18,-12.6])for(const x of[23.85,18])box(x,0,z,.4,4.5,.6,W);[-21,-15.3].forEach((z,i)=>{pic(23.98,1.6,z,1.5,1.9,1,i,-1);pic(17.9,1.6,z,1.5,1.9,1,i+2)});
  for(const x of[20.95,23.4])box(x,0,-13.4,.2,2.3,.5,0x3a4652,'metal');box(22.2,2.3,-13.4,2.65,.22,.5,0x3a4652,'metal');box(22.2,2.36,-13.64,.6,.1,.02,0x4fd07a,'glow');
  px(-8.98,-18.7,-1.5);px(-8.98,1.5,17.3);for(const[a,b]of[[-18.7,-13.9],[-11.9,-1.7],[.3,10.5],[12.5,17.3]])px(-12.52,a,b);for(const x of[-6.8,5.4])box(x,0,-12.45,.5,4.5,.4,W);[-16,-9,-4,3,8.5,15].forEach((x,i)=>pic(x,1.6,-12.5,1.6,1.9,0,i));[-15,-10,-5,5,10,15].forEach((x,i)=>pic(x,1.6,-9,1.6,1.9,0,i+1,-1));
  // 경호 데스크: 승강장 앞, 회장실 앞
  box(22,0,-10.5,3.4,1.02,.75,W);box(22,1.02,-10.5,3.6,.06,.9,0x23292f);box(22,.5,-10.89,3.2,.06,.03,GD,'metal');for(const x of[21.2,22.8]){box(x,1.08,-10.4,.8,.45,.05,C.dk);box(x,1.11,-10.36,.73,.39,.02,0x9cc5ee,'glow');staffed=1;sit(x,-9.6,0x1d2733,0);staffed=0;chairY(x,-9.6,0)}

  box(-21.6,4.7,-20.8,5.4,.06,24.8,0xe0e2e4);
  // 임원 비서실 3곳(12 x 5.4m), 임원실 3곳(12 x 11m)
  EX.forEach((c,i)=>{box(c,4.42,-15.5,6,.04,.3,0xfff0d0,'glow');rug(c,-15.5,11,4.4,0x3a4652);box(c-2,0,-15.7,2.8,1.02,.7,W);box(c-2,1.02,-15.7,3,.06,.85,0xe9e2d6);box(c-1.7,1.08,-15.8,.9,.45,.05,C.dk);box(c-1.7,1.11,-15.84,.82,.39,.02,0x9cc5ee,'glow');staffed=1;sit(c-1.7,-16.6,[0x2f5f9c,0x5d4650,0x24384f][i],P);staffed=0;chairY(c-1.7,-16.6,P);sofa(c-5.2,-14.8,2.4,-P/2,0x3a2f2a);cyl(c+5.2,0,-13.8,.35,.5,C.w);sph(c+5.2,.4,-13.8,.5,C.gr);pic(c+5.85,1.5,-15.6,1.8,1.5,1,i+3,-1);pic(c-2.4,1.7,-17.92,1.8,1.3,0,i);
   rug(c,-23.9,11.2,10.2,[0x5d4650,0x35506b,0x47593f][i]);for(const s of[-1,1])box(c+s*3,4.42,-23.8,.3,.04,8,0xfff0d0,'glow');
   box(c,.74,-25.6,4.4,.12,1.8,W);for(const s of[-1,1])box(c+s*1.7,0,-25.6,.7,.74,1.5,0x3d2718);box(c,.1,-24.9,3.4,.62,.08,0x3d2718);box(c-1,.86,-25.6,1.1,.6,.06,C.dk);box(c-1,.9,-25.64,1.02,.52,.02,0x9cc5ee,'glow');cyl(c+1.5,.86,-25.6,.1,.35,GD,'metal');sph(c+1.5,1.17,-25.6,.16,0xfff0d0,'glow');
   cyl(c,0,-27.1,.35,.45,C.dk);box(c,.45,-27.1,1,.18,.95,0x2b1a18);box(c,.6,-27.58,1,1.3,.16,0x2b1a18);for(const s of[-1,1])chairY(c+s*1,-23.7,0);bks('z',c-5.5,-24.5,8);
   sofa(c-1.8,-19.4,3.4,0,0x3a2f2a);sofa(c-1.8,-22.4,3.4,P,0x3a2f2a);box(c-1.8,.34,-20.9,2.2,.08,1,W);for(const s of[-1,1])box(c-1.8+s*.8,0,-20.9,.12,.34,.8,GD,'metal');cyl(c-1.8,.42,-20.9,.14,.28,0x8fb3d9);table(c+3.6,-22.8,5,.9);
   pic(c+5.85,1.5,-25.5,2.8,1.6,1,i,-1);pic(c-2.6,1.6,-18.5,2,1.5,0,i+1,-1);for(const s of[-1,1]){cyl(c+s*4.6,0,-28.4,.35,.55,C.w);sph(c+s*4.6,.45,-28.4,.6,C.gr)}
   staffed=1;work(c,-27.1,0x24384f,P);staffed=0});
  // 대회의실 앞 로비와 소회의실
  rug(-5,-3.6,24,6,0x35506b);for(const x of[-14,-2]){sofa(x,.4,4,0,0x3a2f2a);box(x,4.42,-3.6,4,.04,.3,0xfff0d0,'glow')}box(-17.6,0,-4,.9,1.05,5,W);box(-17.6,1.05,-4,1.05,.06,5.2,0xe9e2d6);for(let i=0;i<4;i++)cyl(-17.6,1.11,-5.8+i*1.2,.12,.35,[GD,C.ti][i%2],'metal');staffed=1;stand(-16,-6.6,-P/2,0x24384f);plant(7.4,-7.6);plant(-17.6,.3);
  box(13.7,.72,-3.6,5.6,.1,2,W);for(const s of[-1,1])box(13.7+s*2,0,-3.6,.5,.72,1.4,0x3d2718);for(let i=0;i<4;i++)for(const s of[-1,1]){chairY(11.6+i*1.4,-3.6+s*1.6,s>0?0:P);if((i+s)%3==0)work(11.6+i*1.4,-3.6+s*1.6,0x24384f,s>0?0:P)}staffed=0;screen(18.2,-3.6,4,0x8fc0f2,-P/2);
  // 대회의실: 정면 유리창 앞, 30석
  rug(0,10.8,30,13,0x2c3a4c);for(const s of[-1,1]){const Z=10.8;box(0,.72,Z+s*2.6,18,.1,1.6,W);box(0,0,Z+s*2.6,17.4,.72,.2,0x3d2718);box(s*8.6,.72,Z,1.6,.1,3.8,W);for(let i=0;i<11;i++){const x=-8+i*1.6;chairY(x,Z+s*4,s>0?0:P);box(x,.83,Z+s*2.8,.35,.02,.5,0xf4f4f2);staffed=1;if((i+(s>0?0:1))%3==1)work(x,Z+s*4,0x24384f,s>0?0:P);staffed=0}if(s>0)for(const z of[-1.4,0,1.4])chairY(10.1,Z+z,P/2);for(const q of[-4,4])box(q,4.42,Z+s*2.6,7,.04,.25,0xfff0d0,'glow');for(const z of[2,8,13.5,19])box(s*18.4,0,z,.4,4.5,.6,W);pz(s*18.6,1.8,19);plant(s*17.4,17.6);sofa(s*12.5,17.6,4,P,0x3a2f2a)}box(-18.35,.9,10.8,.1,2.8,10,C.dk);box(-18.28,1,10.8,.04,2.6,9.8,0x8fc0f2,'glow');box(-15.2,0,6,1,1.1,.7,W);staffed=1;stand(-16,6,-P/2,0x24384f);staffed=0;pic(18.56,1.6,5,2.6,1.8,1,1,-1);pic(18.56,1.6,14.6,2.6,1.8,1,2,-1);for(const x of[-13,-2,9,15])pic(x,1.6,1.8,3,1.8,0,x&3);for(const x of[-14,14])for(const z of[6,15])box(x,4.42,z,2,.04,2,0xfff0d0,'glow');staffed=1;
 }
 well(6);box(-21.45,4.6,-3,5.4,.25,10.4,0xe4e3de);shaft(3.4,1);box(22.6,3.4,3,2.9,.25,6.2,0xe4e3de);for(const z of[-.3,6.3])box(24.6,0,z,1.4,3.6,.2,0xe4e3de);box(24.4,3.4,3,1.6,.2,6.8,0xe4e3de);
 flush();
}
{ // ========== 8층: 회장 전용층 ==========
 const g=root=new T.Group();scene.add(g);ups[7]=g;L={};Y0=FL[7];staffed=0;
 {
  fbox(0,-.4,-19.1,48.6,.36,21.2,0xeceeef,[EH]);box(0,-.4,5.6,37.8,.36,28.2,0xeceeef);fbox(-21.7,-.4,-31.5,5.2,.36,3.8,0xeceeef);fbox(0,-.04,-19,48.4,.04,21,0xcfc6b8,[EH]);box(0,-.04,5.6,37.4,.04,28.2,0xcfc6b8);fbox(-21.7,-.04,-31.5,5,.04,3.8,0x2b2230);
  // 바깥 벽
  for(const s of[-1,1]){wall('z',s*24.15,s<0?-33.2:-29.5,-8.5,{t:.2});wall('x',-8.5,...(s<0?[-24.2,-18.7]:[18.7,24.2]),{t:.2});wall('z',s*18.75,-8.5,19.6,{t:.2})}wall('x',-29.5,17.6,24.2,{t:.2});wall('x',-33.2,-24.2,-19.2,{t:.2});wall('z',-19.2,-33.2,-29.6,{t:.2});
  wall('z',17.6,-29.5,-8.7,{doors:[[-10.6,1.7]],lock:{[-10.6]:'회장 전용'},sw:-1});wall('x',-13,-19,17.6,{doors:[[-15,1.7]],solid:1,lock:{[-15]:'회장실'},sw:1});wall('x',-9.3,-10.9,-4,{});wall('x',-9.3,-4,13.5,{glass:1});wall('z',13.5,-13,-9.3,{glass:1});wall('z',-4,-13,-9.3,{});box(18.2,0,-8.6,1.5,4.6,.3,C.w);wall('x',-3.7,-18.7,18.7,{doors:[[2.4,2.2]],solid:1});wall('z',9.9,-29.5,-13,{doors:[[-20,1.6]],solid:1});wall('z',-10.9,-9.3,-3.7,{doors:[[-6.5,1.7]],lock:{[-6.5]:'출입 통제'},sw:-1});wall('z',-19,-29.5,-22.2);wall('z',-19,-19.8,-8.6);box(-19,2.6,-21,.45,2,2.4,C.w);
  // 승강장 홀과 긴 복도
  exec(4.5);rug(22.2,-19,2.4,19.6);rug(3.2,-6.5,27,3);rug(15.6,-10.7,3,4.6);for(let z=-27;z<-9;z+=3)box(22.2,4.42,z,.9,.04,.9,0xffe2b0,'glow');box(15.6,4.42,-10.7,.9,.04,.9,0xffe2b0,'glow');for(let x=-9;x<17;x+=3.2)box(x,4.42,-6.5,.9,.04,.9,0xffe2b0,'glow');
  pz(23.98,-29.3,-8.7);pz(17.9,-25.5,-11.6);for(const z of[-24,-18,-12.6])for(const x of[23.85,18])box(x,0,z,.4,4.5,.6,W);[-21,-15.3].forEach((z,i)=>{pic(23.98,1.6,z,1.5,1.9,1,i,-1);pic(17.9,1.6,z,1.5,1.9,1,i+2)});
  for(const x of[20.95,23.4])box(x,0,-13.4,.2,2.3,.5,0x3a4652,'metal');box(22.2,2.3,-13.4,2.65,.22,.5,0x3a4652,'metal');box(22.2,2.36,-13.64,.6,.1,.02,0x4fd07a,'glow');
  px(-12.72,-18.7,-16.1);px(-12.72,-13.9,-4.3);px(-9.02,-10.6,-4.2);px(-3.98,-18.5,-11.2);px(-3.98,-10.6,1.2);px(-3.98,3.7,18.4);for(const x of[-4.3,.4,6.5,12])box(x,0,-4.05,.5,4.5,.4,W);pic(-7.2,1.6,-9,1.6,1.9,0,2);[-7.4,-1.8,5,9.2,14.8].forEach((x,i)=>pic(x,1.6,-4,1.6,1.9,0,i+1,-1));TZ=3.5;
  // 회장실과 복도 사이 실내 정원
  box(4.75,.005,-14.65,17,.03,3.3,0x7f9f5e);for(const x of[-2,2.6,7,11.4])tree(x,-14.8,2.2);for(let i=0;i<46;i++)sph(-3.4+rnd()*16.2,0,-16.1+rnd()*2.9,.18+rnd()*.22,[C.gr,0x6f9a55,0x83936c,0xe88aa0][i%4]);for(const x of[.4,5,9.4])sph(x,-.15,-13.8,.5,0xb9bcbf);
  // 회장 비서실
  rug(-14.9,-11.6,6.6,7.4,0x2c3a4c);box(-14.9,4.42,-12.4,.3,.04,6,0xfff0d0,'glow');box(-8,4.42,-14.6,6,.04,.3,0xfff0d0,'glow');staffed=1;desk(-7,-14.9,4.6,2);staffed=0;cab(-10.8,-16.05,3);plant(-4.9,-15.9);plant(-18,-15.6);pic(-18.7,1.6,-13.6,1.6,1.6,1,2);TZ=4.25;box(-17.2,0,-10.75,.8,1.05,2.8,W);box(-17.2,1.05,-10.75,1,.06,3,0xe9e2d6);for(const z of[-11.4,-10.1]){box(-17.4,1.11,z,.05,.42,.7,C.dk);box(-17.43,1.14,z,.02,.36,.63,0x9cc5ee,'glow')}sofa(-12.9,-9.6,2.4,0,0x3a2f2a);TZ=0;
  // 경호 데스크: 승강장 앞, 회장실 앞
  box(22,0,-10.5,3.4,1.02,.75,W);box(22,1.02,-10.5,3.6,.06,.9,0x23292f);box(22,.5,-10.89,3.2,.06,.03,GD,'metal');for(const x of[21.2,22.8]){box(x,1.08,-10.4,.8,.45,.05,C.dk);box(x,1.11,-10.36,.73,.39,.02,0x9cc5ee,'glow');staffed=1;sit(x,-9.6,0x1d2733,0);staffed=0;chairY(x,-9.6,0)}
  TZ=4.75;  box(-8,0,-9.85,.75,1.02,1.6,W);box(-8,1.02,-9.85,.9,.06,1.75,0x23292f);box(-7.61,.5,-9.85,.03,.06,1.4,GD,'metal');box(-8.1,1.08,-9.85,.05,.45,.8,C.dk);box(-8.14,1.11,-9.85,.02,.39,.73,0x9cc5ee,'glow');staffed=1;sit(-8.95,-9.85,0x1d2733,-P/2);staffed=0;chairY(-8.95,-9.85,-P/2);TZ=0;
  // 회장 전용 침실
  rug(13.7,-21.3,6.6,15.8,0x24406b);box(13.7,4.42,-22,.3,.04,8,0xfff0d0,'glow');box(13.7,.1,-25.6,3.4,.35,3.4,W);box(13.7,.45,-25.5,3.2,.3,3.2,0xf4f1ea);box(13.7,.72,-24.8,3.25,.08,2,0x24406b);for(const s of[-1,1]){box(13.7+s*.75,.74,-26.6,1.2,.2,.6,0xffffff);box(13.7+s*2.3,0,-26.9,.7,.6,.7,W);sph(13.7+s*2.3,.75,-26.9,.2,0xfff0d0,'glow')}box(13.7,.1,-27.4,3.8,1.5,.2,W);{const MB=0xece6dc;wall('x',-17.6,9.9,17.6,{doors:[[12.3,1]],solid:1,t:.15});box(13.75,4.35,-15.3,.3,.04,5,0xfff0d0,'glow');box(13.75,.006,-15.3,7.5,.02,4.4,MB);box(10.38,0,-15,.75,.85,2.6,0x3a2f2a);box(10.38,.85,-15,.8,.05,2.7,MB);for(const z of[-15.7,-14.3])cyl(10.4,.9,z,.2,.05,C.w);box(10.04,1.2,-15,.03,1,2.4,0xcfe3ef,'metal');for(const z of[-16.5,-13.5])sph(10.1,2.3,z,.08,0xfff0d0,'glow');cyl(13.3,0,-13.6,.2,.42,C.w);box(13.3,.42,-13.33,.42,.5,.16,C.w);box(12.35,0,-14,.06,1.9,1.6,0x9fc4d8,'glass');box(15.95,0,-13.85,2.9,.58,1.5,C.w);box(15.95,.35,-13.85,2.6,.24,1.2,0xbfdde8);cyl(17.2,.58,-13.85,.04,.25,GD,'metal');box(16.8,0,-16.65,1.5,.1,1.7,0xdcd6cc);box(16.05,.1,-16.65,.03,2.1,1.7,0x9fc4d8,'glass');cyl(17.25,2.2,-16.65,.2,.03,GD,'metal');box(15.15,.62,-17.69,4.7,2.66,.04,C.dk)}box(10.25,1,-25,.08,1.5,2.8,C.dk);box(10.3,1.08,-25,.03,1.34,2.64,0x8fc0f2,'glow');plant(16.4,-28.4);pic(17.3,1.5,-22,2.4,1.4,1,3,-1);
  // 회장실: 침실까지 36 x 13m
  rug(-4.6,-21.3,27.2,15.8,0x7a2f35);for(const z of[-27,-21.5,-16])box(-5.2,4.44,z,20,.04,.22,0xfff0d0,'glow');for(const x of[-5.2,3])for(const k of[0]){tor(x,3.7,x<0?-21:-19.2,1.3,.05,P/2,0,GD);cyl(x,3.7,x<0?-21:-19.2,.03,.8,GD,'metal');for(let i=0;i<14;i++){const a=i/14*6.283;sph(x+1.3*Math.cos(a),3.55,(x<0?-21:-19.2)+1.3*Math.sin(a),.11,0xfff0d0,'glow')}}
  {const q=-5.2;box(q,.74,-24.6,6,.14,2.4,0x4a3020);for(const s of[-1,1])box(q+s*2.4,0,-24.6,.9,.74,2,0x3d2718);box(q,.1,-23.6,5.6,.62,.08,0x3d2718);box(q,.3,-23.55,5.2,.05,.02,GD,'metal');box(q-1.3,.88,-24.8,1.2,.64,.06,C.dk);box(q-1.3,.92,-24.84,1.12,.56,.02,0x9cc5ee,'glow');cyl(q+2,.88,-24.6,.14,.06,GD,'metal');cyl(q+2,.9,-24.6,.03,.4,GD,'metal');sph(q+2,1.3,-24.6,.18,0xfff0d0,'glow');box(q+.4,.88,-24.4,.5,.04,.4,0xf4f4f2);
   cyl(q,0,-26.8,.4,.45,C.dk);box(q,.45,-26.8,1.1,.18,1,0x3a2320);box(q,.6,-27.3,1.1,1.5,.18,0x3a2320);for(const s of[-1,1]){box(q+s*.6,.6,-26.8,.12,.32,.9,0x3a2320);chairY(q+s*1.2,-22,0);cyl(q+s*4.4,0,-28,.04,3,GD,'metal');box(q+s*4.8,1.5,-28,.85,1.3,.04,s>0?0xffffff:0x1b5fc4);box(q+s*8,0,-28.2,1,1.1,1,0x2b2230);sph(q+s*8,1.1,-28.2,.6,s>0?GD:0x4f7fb0,s>0?'metal':'wall')}}
  TZ=1.7;sofa(2.6,-18.4,5.6,0,0x4a3020);sofa(2.6,-23.4,5.6,P,0x4a3020);sofa(-1.4,-20.9,3,-P/2,0x4a3020);sofa(6.6,-20.9,3,P/2,0x4a3020);box(2.6,.34,-20.9,3.4,.1,1.6,W);for(const s of[-1,1])box(2.6+s*1.4,0,-20.9,.15,.34,1.3,GD,'metal');cyl(2.6,.44,-20.9,.2,.3,0x8fb3d9);sph(2.6,.7,-20.9,.3,0x7fa865);TZ=0;
  table(-12.6,-20,8,1.6);TZ=3.5;cyl(-9,0,-18.2,.8,.9,0x6b4a35);sph(-9,.9,-18.2,.8,0x4f7fb0);TZ=0;plant(-17.2,-28.4);plant(7.4,-28.4);TZ=3.5;box(-3,0,-17.05,8,1,.6,W);for(let i=0;i<9;i++)cyl(-6.4+i*.85,1,-17.05,.11,.4,[GD,0x5d7387,0xb5695a][i%3],'metal');for(const x of[-10,-3,5])pic(x,1.7,-16.76,2.8,1.8,0,x&3,-1);TZ=0;pic(9.62,1.5,-25,2.8,1.7,1,1,-1);
  const sz=(z,l)=>{box(-18.4,0,z,.7,.12,l,W);for(const s of[-1,1])box(-18.4,0,z+s*l/2,.7,2.6,.08,W);box(-18.72,0,z,.05,2.6,l,0x4a3225);for(let y=.12;y<2.6;y+=.62){box(-18.4,y+.56,z,.7,.06,l,W);if(y<2.3)for(let q=-l/2+.2;q<l/2-.15;q+=.26)if(rnd()<.88)box(-18.3,y,z+q,.4,.34+rnd()*.16,.2,BK[Math.floor(rnd()*6)])}};
  for(const z of[-28.2,-25.8,-23.4,-18.56,-16.14])sz(z,2.36);sz(-14.1,1.6);
  // 비밀공간: 왼쪽 기둥 속. 금고 ← 소장품 → 전용 엘리베이터
  box(-21.65,.005,-19,4.6,.03,20.6,0x1c2430);for(const x of[-23.6,-19.6])box(x,4.4,-19,.1,.06,19,0x5aa2ff,'glow');
  box(-23.2,0,-16.6,1.9,4.5,.5,st,'metal');box(-19.5,0,-16.6,.8,4.5,.5,st,'metal');box(-21.1,3,-16.6,2.5,1.5,.5,st,'metal');disc(-19.6,.15,-14.4,.5,2.9,2.9,0xa9b0b6);tor(-19.95,1.6,-14.4,1.25,.08,0,P/2,0x59616a);tor(-20.05,1.6,-14.4,.55,.06,0,P/2,GD);box(-20.05,1.15,-14.4,.07,.95,.07,GD,'metal');box(-20.05,1.6,-14.4,.07,.07,.95,GD,'metal');
  for(let k=0;k<8;k++)for(let y=0;y<6;y++){const z=-15.7+k*.86;box(-23.75,.1+y*.62,z,.5,.58,.8,y%2?0x9aa1a7:0xa9b0b6,'metal');box(-23.48,.36+y*.62,z,.03,.08,.2,GD,'metal')}
  for(const z of[-11.2,-9.6]){box(-20.4,0,z,1.8,.4,1.3,C.dk);for(let b=0;b<4;b++)for(let a=0;a<3-b*.6;a++)for(let c=0;c<4-b;c++)box(-20.9+a*.5+b*.2,.4+b*.17,z-.46+c*.3+b*.1,.46,.16,.26,0xe0b040,'metal')}
  const cs=(x,z,fn)=>{box(x,0,z,1.1,.95,1.1,0x2b2230);box(x,.95,z,1,1.2,1,C.gl,'glass');box(x,2.15,z,1.06,.06,1.06,GD,'metal');box(x,2.11,z,.8,.03,.8,0xfff0d0,'glow');fn(x,z)};
  cs(-23.4,-18,(x,z)=>{tor(x,1.3,z,.3,.06,P/2,0,0xe0b040);for(let i=0;i<6;i++){const a=i*1.047;box(x+.3*Math.cos(a),1.3,z+.3*Math.sin(a),.07,.28,.07,0xe0b040,'metal');sph(x+.3*Math.cos(a),1.55,z+.3*Math.sin(a),.06,0xc2303a)}});cs(-23.4,-19.8,(x,z)=>{disc(x,1.1,z,.5,.6,.5,0x3f8df0);cyl(x,.96,z,.2,.16,GD,'metal')});cs(-23.4,-21.6,(x,z)=>{disc(x,1.2,z,.36,.46,.36,0x2fae6a);cyl(x,.96,z,.12,.26,GD,'metal')});cs(-20,-17.9,(x,z)=>{cyl(x,.97,z,.14,.1,0x2f5f9c);sph(x,1.05,z,.26,0xe9edf2);cyl(x,1.5,z,.1,.35,0xe9edf2)});
  for(let i=0;i<4;i++)pic(-19.3,1.7,-24-i*1.35,1.1,1.5,1,i,-1);for(let i=0;i<2;i++)for(let y=0;y<5;y++){box(-23.7,.05+y*.5,-23.4+i*-.98,.8,.47,.94,0x4a525a,'metal');box(-23.28,.22+y*.5,-23.4-i*.98,.03,.1,.34,0xf4f4f2)}
  rug(-22.4,-27,3,3.6,0x7a2f35);box(-23,.74,-27,1.2,.1,2.6,0x4a3020);for(const s of[-1,1])box(-23,0,-27+s*1,1,.74,.4,0x3d2718);box(-23.2,.84,-27,.06,.5,.9,C.dk);box(-23.16,.87,-27,.02,.44,.84,0x9cc5ee,'glow');cyl(-21.7,0,-27,.35,.45,C.dk);box(-21.7,.45,-27,.85,.18,.9,0x3a2320);box(-21.3,.6,-27,.16,1.1,.9,0x3a2320);box(-24,1.4,-27,.05,1.6,3.2,C.dk);box(-23.96,1.5,-27,.03,1.4,3,0x4f8df0,'glow');
  vip(7);rug(-20.3,-31.4,1.7,2.8);box(-20.3,4.42,-31.4,.25,.04,2,0xfff0d0,'glow');
  // 회장 접견실: 정면 전체를 내려다보는 응접 공간과 만찬장
  rug(2,10,15,15,0x7a2f35);rug(-12.6,9,10,15,0x2c3a4c);for(const s of[-1,1]){sofa(2,10+s*4,6,s>0?0:P,0x4a3020);sofa(2+s*5,10,4,s*P/2,0x4a3020);pz(s*18.6,-3.5,19)}box(2,.34,10,4,.1,2,W);for(const s of[-1,1])box(2+s*1.6,0,10,.16,.34,1.6,GD,'metal');cyl(2,.44,10,.22,.35,0x8fb3d9);sph(2,.75,10,.36,0x7fa865);tor(2,3.6,10,1.9,.06,P/2,0,GD);for(let i=0;i<20;i++){const a=i/20*6.283;sph(2+1.9*Math.cos(a),3.45,10+1.9*Math.sin(a),.12,0xfff0d0,'glow')}
  box(-12.6,.74,9,2.6,.12,10,W);for(const s of[-1,1])box(-12.6,0,9+s*3.6,1.4,.74,.4,0x3d2718);for(let i=0;i<6;i++)for(const s of[-1,1]){chairY(-12.6+s*1.9,4.9+i*1.64,s*P/2);cyl(-12.6+s*.85,.86,4.9+i*1.64,.22,.03,0xf6f6f4)}for(let i=0;i<3;i++){cyl(-12.6,.86,6+i*3,.05,.4,GD,'metal');sph(-12.6,1.3,6+i*3,.13,0xfff0d0,'glow')}for(const z of[5,9,13])box(-12.6,4.42,z,.4,.04,2.4,0xfff0d0,'glow');
  TZ=3.6;box(14,0,-2.4,1,1.1,7,W);box(14,1.1,-2.4,1.2,.07,7.2,0x23292f);bks('z',18.1,-2.4,8);for(let i=0;i<6;i++)cyl(14,1.17,-5+i*1.1,.1,.35,[GD,0xb5695a,0x5d7387][i%3],'metal');for(let i=0;i<4;i++){cyl(12.4,0,-5+i*1.7,.06,.7,C.dk);cyl(12.4,.7,-5+i*1.7,.3,.1,0x4a3020)}staffed=1;stand(15.6,-2.4,P/2,0x24384f);staffed=0;TZ=0;
  cyl(13.6,0,11,2.2,.14,0x2b2230);box(13.6,.75,11,2,.35,2.2,0x14181d);for(const[a,b]of[[-.8,-.9],[.8,-.9],[0,.9]])cyl(13.6+a,.14,11+b,.08,.62,0x14181d);box(13.6,1.0,9.8,1.8,.12,.4,0xf6f6f4);box(14.4,1.1,11.2,.06,1.3,2,0x14181d);box(13.6,.14,8.9,1,.4,.45,0x2b1a18);
  TZ=5;for(let i=0;i<4;i++){const x=-15.5+i*4.4;box(x,0,-7.6,1,1.1,1,0x2b2230);[()=>sph(x,1.1,-7.6,.5,GD,'metal'),()=>{cyl(x,1.1,-7.6,.12,.8,0xe9edf2);sph(x,1.8,-7.6,.3,0xe9edf2)},()=>{cyl(x,1.1,-7.6,.3,.3,0x8fb3d9);sph(x,1.3,-7.6,.4,0x8fb3d9)},()=>sph(x,1.1,-7.6,.5,0x4f7fb0)][i]();pic(x+2.2,1.5,-8.4,2,1.8,0,i)}TZ=0;
  for(const x of[-17.4,17.4])plant(x,17.8);sofa(-13,17.8,4,P,0x3a2f2a);for(const x of[-6,6,15])for(const z of[-1,4,15])box(x,4.42,z,2,.04,2,0xfff0d0,'glow');staffed=1;
  // 회장실 쪽은 위에서 내려다볼 때도 가려 둔다
  box(-3.35,4.7,-21.3,41.9,.06,16.6,0xe0e2e4);box(-7.5,4.7,-11.15,7.1,.06,3.8,0xe0e2e4);box(-21.6,4.72,-20.8,5.4,.06,24.8,0xe0e2e4);box(-14.95,4.7,-8.35,7.9,.06,9.3,0xe0e2e4);box(-21.7,4.7,-31.5,5.2,.06,3.6,0xe0e2e4);
 }
 flush();
}
staffed=1;
{ // ========== 지하 벙커 (회장 전용 엘리베이터로만 갈 수 있다) ==========
 const g=root=new T.Group();scene.add(g);ups[8]=g;L={};Y0=FL[8];staffed=0;TX=-52;TZ=-5;
 const CO=0xa3a8ac,DK=0x7d848a,st=0x8d949b,disc=(x,y,z,w,h,d,c)=>put('s','metal',x,y,z,w,h,d,c),P=Math.PI;
 box(40,-.3,-20,25.4,.3,27.4,0x8b9196);fbox(40,4.6,-20,25.4,.3,27.4,0xc9ccce,[[28.06,30.74,-27.96,-25.24]]);
 box(27.5,0,-20,.4,4.6,27.4,CO);box(52.6,0,-20,.45,4.6,27.4,0xb9bec2);wall('x',-33.5,27.3,52.7,{doors:[[51.2,1.6]],lock:{51.2:'비밀 통로'},sw:1});box(27.6,0,-6.5,.6,4.6,.4,CO);box(34.05,0,-6.5,8.7,4.6,.4,CO);box(28.8,2.8,-6.5,1.8,1.8,.4,CO);wall('z',30.4,-20,-6.7,{});box(28.95,.005,-13.2,1.4,.02,13,0x6a1f2a);for(let z=-18;z<-7;z+=3)box(28.95,4.42,z,.7,.04,.7,0xffe2b0,'glow');box(47.15,0,-6.5,11.1,4.6,.4,CO);box(40,0,-6.5,3.2,4.6,.4,CO);for(let x=30;x<52;x+=4)for(const z of[-33.2,-6.8])box(x,0,z,.5,4.6,.3,DK);
 for(const[x,z,w,d]of[[31.3,-31,4,.3],[43.5,-31,12,.3],[43.5,-27,12,.3],[43.5,-22.5,12,.3],[33,-22,4,.3],[32,-13,6,.3],[41,-13,5,.3],[48.5,-13,5,.3],[32,-9,6,.3]])box(x,4.5,z,w,.05,d,0xffffff,'glow');
 vip(8);
 box(35,0,-26.7,.3,4.6,13.4,CO);
for(const z of[-31,-29.6])box(28.6,0,z,.9,.45,1.2,DK);
 // 상황실
 for(const x of[38.6,43.2,47.8])screen(x,-32.9,4.4,0x8fc0f2);desk(41,-28.8,5,4);desk(47,-28.8,5,4);cyl(43.8,0,-24,1.7,.85,0x2b3138);cyl(43.8,.85,-24,1.5,.05,C.blue,'glow');sph(43.8,1.15,-24,.75,0x62a4f5,'holo');for(let i=0;i<4;i++)tor(43.8,1.9,-24,.78,.012,i*.8,i*.6,0x62a4f5);for(let i=0;i<6;i++){const a=i*1.047;chairY(43.8+2.5*Math.sin(a),-24+2.5*Math.cos(a),a)}
 // 생활실 · 비축 창고 · 발전실
 wall('x',-20,27.7,35,{doors:[[29,1.6],[33.4,1.7]],solid:1,lock:{29:'회장 주차장',33.4:'간이 회장실'},sw:-1});wall('x',-20,35,52.3,{doors:[[41,2],[48.5,2]],solid:1,sw:-1});wall('z',37,-20,-6.7);wall('z',45,-20,-6.7);
 {const W=0x5c3f2d,GD=0xd0b060;TX+=1.4;box(32.3,.005,-13.3,6.3,.02,13,0x8a7560);box(32.3,.02,-13.6,5.8,.02,10.4,0x6a1f2a);for(const s of[-1,1])box(32.3+s*2.7,.04,-13.6,.07,.006,10,GD);
 box(32.3,.74,-10.6,4.4,.12,1.8,W);for(const s of[-1,1])box(32.3+s*1.7,0,-10.6,.7,.74,1.5,0x3d2718);box(32.3,.1,-11.3,3.4,.62,.08,0x3d2718);box(31.2,.86,-10.6,1.1,.6,.06,C.dk);box(31.2,.9,-10.56,1.02,.52,.02,0x9cc5ee,'glow');cyl(33.8,.86,-10.6,.1,.35,GD,'metal');sph(33.8,1.17,-10.6,.16,0xfff0d0,'glow');cyl(32.3,0,-9.1,.35,.45,C.dk);box(32.3,.45,-9.1,1.1,.18,1,0x2b1a18);box(32.3,.6,-8.6,1.1,1.4,.16,0x2b1a18);for(const s of[-1,1]){chairY(32.3+s,-12.6,P);cyl(32.3+s*2.9,0,-8,.04,2.8,GD,'metal');box(32.3+s*3.2,1.4,-8,.7,1.2,.04,s>0?0xffffff:0x1b5fc4)}screen(32.3,-6.95,4.4,0x8fc0f2,P);
 sofa(30.4,-16.6,3,-P/2,0x3a2f2a);sofa(34.2,-16.6,3,P/2,0x3a2f2a);box(32.3,.34,-16.6,1.2,.08,2,W);sph(32.3,.42,-16.6,.22,0x7fa865);bks('z',29.45,-12,6);bed(34.85,-13.1,0x24406b);box(35.35,1.4,-17,.06,1.6,2.6,GD);box(35.3,1.48,-17,.04,1.44,2.44,0x35506b);tor(32.3,3.7,-13.6,1.1,.05,P/2,0,GD);for(let i=0;i<12;i++){const a=i*.5236;sph(32.3+1.1*Math.cos(a),3.56,-13.6+1.1*Math.sin(a),.1,0xfff0d0,'glow')}TX-=1.4}
 for(const x of[38.2,43.4])for(const y of[0,1.1,2.2]){box(x,y+.95,-11.6,1.3,.06,8,DK,'metal');for(let i=0;i<7;i++)box(x,y,-15+i*1.13,.95,.6+rnd()*.3,.9,[0xb59f80,0x8fb3d9,0x7d9175,0xd8a05a][Math.floor(rnd()*4)])}
 for(const z of[-16.4,-11.6]){box(47.2,0,z,2,.3,3.6,DK);box(47.2,.3,z,1.7,1.5,3.2,0xe0b040);box(47.2,1.8,z+.8,.3,2.8,.3,DK,'metal');box(48.07,.8,z,.02,.5,.8,0x4fd07a,'glow')}for(const z of[-16.5,-12.6,-8.7]){cyl(51,0,z,1,3.2,0xc6cbd0,'metal');cyl(51,3.2,z,.12,1.4,DK,'metal')}cab(47.5,-7.1,4);
 { // ---------- 지하 비밀 연구소 ----------
  const P=Math.PI;box(67.2,-.3,-20,29,.3,27.4,0xe3e8ea);for(let x=54;x<82;x+=3)box(x,-.004,-20,.04,.01,26.6,0xb9c2c8);for(let z=-32;z<-7;z+=3)box(67.2,-.004,z,28,.01,.04,0xb9c2c8);box(67.2,4.6,-20,29,.3,27.4,0xd5d9dc);box(81.6,0,-25.85,.4,4.6,15.7,0xdfe4e7);box(81.6,0,-10.65,.4,4.6,8.7,0xdfe4e7);box(81.6,3,-16.5,.4,1.6,3,0xdfe4e7);wall('x',-33.5,52.8,81.6,{doors:[[78.5,1.7]],solid:1,lock:{78.5:'차원 게이트 연구소'},sw:1});box(68.4,0,-6.5,26.6,4.6,.4,0xdfe4e7);box(54,3,-6.5,2.4,1.6,.4,0xdfe4e7);for(const z of[-33.25,-6.75])box(67.2,2.6,z,28.6,.06,.06,0x5aa2ff,'glow');for(const x of[58,67,76])for(const z of[-28,-20,-11])box(x,4.5,z,5,.05,.3,0xffffff,'glow');
  // 배양 캡슐
  for(let i=0;i<4;i++){const x=56+i*4.1,z=-30.8;cyl(x,0,z,1.5,.35,0x59616a,'metal');tube(x,z,1.3,3.5);cyl(x,.35,z,1.22,3.1,[0x62d6c4,0x5aa2ff][i%2],'holo');cyl(x,3.45,z,1.45,.35,0x59616a,'metal');human(x,.45,z,1.05,0xe8edf1,'wall');box(x+1.9,0,z+1,.6,1.1,.4,C.w);box(x+1.9,1.1,z+1,.6,.4,.04,0x9cc5ee,'glow')}
  // 시공간 게이트
  cyl(67,0,-20.5,3.4,.2,0x59616a,'metal');cyl(67,.2,-20.5,2.9,.06,C.blue,'glow');tor(67,2.35,-20.5,1.95,.22,0,0,0xc6cbd0);tor(67,2.35,-20.3,1.72,.06,0,0,C.blue,1,M.glow);put('s','holo',67,.6,-20.5,3.4,3.5,.12,0x7fb8ff);for(const s of[-1,1]){box(67+s*2.5,0,-20.5,.5,3.2,.8,0x3a4652,'metal');box(67+s*2.5,.6,-20.08,.12,2,.02,C.blue,'glow')}
  dna(76.5,-21.5);for(const s of[-1,1])arm(59.5,-21-s*1.6,s);box(59.5,.8,-21,2.6,.12,1,C.w);box(59.5,0,-21,.6,.8,.6,0x59616a);
  // 표본 벽
  for(const y of[.3,1.2,2.1])for(let i=0;i<22;i++){const x=56+i*1.1;if(!i)box(67.5,y-.06,-7.1,24.6,.06,.7,0x9aa1a7,'metal');cyl(x,y,-7.1,.2,.55,[0x62d6c4,0xf0c050,0xb48ae0,0x5aa2ff][(i*3+y*10|0)%4],'glow')}
  for(let i=0;i<4;i++)rack(80.3,-27+i*1.5);staffed=1;for(const x of[58.5,66,73.5])desk(x,-13.6,5.6,4);bench(61,-9.8,5.4);bench(72,-9.8,5.4);for(const[x,z,a]of[[61.4,-28,0],[70,-28,0],[64.4,-17.6,0],[74,-21,-P/2],[59.5,-18.4,0]])stand(x,z,a,0xffffff);
 }
 TX=TZ=0;
 { // ---------- 지하 확장 ----------
  const P=Math.PI,LW=0xdfe4e7,RM=(x0,x1,z0,z1,c,k)=>{const x=(x0+x1)/2,z=(z0+z1)/2,w=x1-x0,d=z1-z0;box(x,-.3,z,w,.3,d,c);box(x,4.6,z,w,.3,d,k);for(let a=x0+5;a<x1-2;a+=8)for(let b=z0+4;b<z1-2;b+=8)box(a,4.5,b,4.6,.05,.3,0xffffff,'glow')};
  RM(-53.7,-24.7,-38.7,24.9,0x9aa0a5,0xc9ccce);RM(-24.7,.3,-11.3,24.9,0x7d848a,0xc9ccce);RM(29.7,53.7,-38.7,-11.3,0xe3e8ea,0xd5d9dc);RM(.3,53.7,-11.3,24.9,0xe3e8ea,0xd5d9dc);
  for(const s of[-1,1]){const c=s<0?CO:LW;box(s*53.6,0,-6.9,.4,4.6,63.6,c);box(s*39.1,0,24.8,29.2,4.6,.4,c);if(s>0)box(12.3,0,24.8,24.6,4.6,.4,c)}box(-20.6,0,24.8,8,4.6,.4,CO);box(-3.8,0,24.8,7.4,4.6,.4,CO);box(-12,4,24.8,9.2,.6,.5,DK);wall('x',-38.5,-53.5,-24.5,{doors:[[-29,1.7]],solid:1,lock:{[-29]:'복제 인간 실험실'},sw:1});wall('x',-38.5,29.7,53.7,{doors:[[33,1.7]],lock:{33:'보안구역'},sw:1});box(2,-.3,-40.5,68.4,.3,3.8,0x8b9196);box(2,4.6,-40.5,68.4,.3,3.8,0xc9ccce);box(2,0,-42.3,68.4,4.6,.3,CO);for(const x of[-32.1,36.1])box(x,0,-40.5,.3,4.6,3.8,CO);box(12.75,0,-38.62,25.3,4.6,.2,CO);box(28.7,0,-38.62,2.2,4.6,.2,CO);box(26.5,2.6,-38.62,2.2,2,.2,CO);box(2,.005,-40.5,66,.02,2,0x6a1f2a);for(let x=-29;x<36;x+=5){box(x,4.5,-40.5,2.6,.05,.25,0xffffff,'glow');box(x,1.2,-42.12,.08,.5,.04,0x5aa2ff,'glow')}box(.45,0,6.7,.5,4.6,36.4,0xb9bec2);
  // 벙커: 격납고
  staffed=0;wall('z',-24.7,-11.3,24.7,{solid:1});
  box(-12,.004,8,6.4,.01,9.4,0x2b3138);for(const s of[-1,1]){box(-12+s*3.2,.005,8,.12,.02,9.4,0xd0b060,'metal');box(-12,.005,8+s*4.7,6.5,.02,.12,0xd0b060,'metal');box(-12+s*3.4,4.45,8,.15,.05,9,0xfff0d0,'glow')}box(-12,4.45,8,.15,.05,9,0xfff0d0,'glow');box(-17.4,.006,-9.6,13.6,.02,2,0x6a1f2a);box(-12,.006,-3.2,2,.02,13,0x6a1f2a);box(-8.2,0,4.6,.5,1.6,.4,C.w);box(-8.2,1.05,4.38,.3,.35,.02,0x4fd07a,'glow');for(const[x,z]of[[-23.6,23.4],[-.6,23.4],[-.6,-10.2]])plant(x,z);for(const s of[-1,1]){for(const z of[-5,4,13,21])box(-12.1+s*12.2,2.9,z,.06,.2,3,0xfff0d0,'glow')}
  // 출동 통로와 차량 승강기 승강로
  const FR=(x0,x1,z0,z1,h=0)=>{box((x0+x1)/2,-.3,(z0+z1)/2,x1-x0,.3,z1-z0,0x7d848a);if(!h)box((x0+x1)/2,4.6,(z0+z1)/2,x1-x0,.3,z1-z0,0xc9ccce)};FR(-17,71.4,25,35);FR(61.2,71.4,-36.4,25,1);fbox(66.3,4.6,-5.7,10.2,.3,61.4,0xc9ccce,[[63.9,68.7,-32.1,-25.9]]);
  box(-17,0,30,.4,4.6,10,CO);box(27.2,0,35.1,88.8,4.6,.3,CO);box(71.5,0,-.6,.3,4.6,71.8,CO);box(61.2,0,-5.8,.3,4.6,61.2,CO);box(66.3,0,-36.5,10.6,4.6,.3,CO);box(57.5,0,24.8,7.6,4.6,.4,CO);
  for(let x=-12;x<70;x+=8)box(x,4.5,30,4,.05,.3,0xffffff,'glow');for(let z=-22;z<26;z+=8)box(66.3,4.5,z,.3,.05,4,0xffffff,'glow');for(let x=-13;x<64;x+=5)box(x,.005,30,2,.01,.15,0xe8c84a);for(let z=-22;z<26;z+=5)box(66.3,.005,z,.15,.01,2,0xe8c84a);
  for(const s of[-1,1]){box(66.3+s*2.4,4.9,-29,.1,.6,6.2,DK);box(66.3,4.9,-29+s*3.1,4.8,.6,.1,DK);for(const z of[-32.2,-25.8])box(66.3+s*2.7,0,z,.25,4.6,.25,0xe8c84a,'metal')}for(let i=0;i<8;i++)box(64.2+i*.6,.005,-25.4,.4,.01,.5,i%2?0x2b3138:0xe8c84a);for(let i=0;i<9;i++)box(-16+i,.005,23.6,.5,.01,.6,i%2?0x2b3138:0xe8c84a);for(const x of[-18,-6])for(const z of[-2,10])box(x,0,z,.8,4.6,.8,DK);
  // 복제 인간 실험실
  staffed=1;wall('x',-10,-53.5,-24.7,{doors:[[-39,3]],solid:1});wall('x',8,-53.5,-24.7,{doors:[[-39,3]],solid:1});
  box(-39,.005,-24.2,28,.02,27.6,0xdfe4e7);box(-39,.02,-24,3,.02,27.6,0x8fa3b5);
  [-34.5,-28.5,-22.5].forEach((z,i)=>{for(const x of[-50,-45,-33,-28]){const no=x==-28&&i==2;cyl(x,0,z,1.5,.4,0x3a4652,'metal');cyl(x,.4,z,1.35,.05,no?0xff5a4a:0x62d6c4,'glow');cyl(x,3.6,z,1.5,.5,0x3a4652,'metal');if(no){for(let k=0;k<9;k++)box(x+Math.sin(k*2.4)*1.8,.01,z+1+Math.cos(k*2.4)*1.6,.3,.04,.22,C.gl,'glass',k);cyl(x+.4,.02,z+1.6,1.7,.02,0x62d6c4,'holo');for(let k=0;k<8;k++){const a=k*.785;if(k%3)box(x+1.3*Math.sin(a),.4,z+1.3*Math.cos(a),.5,.5+k%4*.4,.06,C.gl,'glass',a)}}else{tube(x,z,1.3,3.6);cyl(x,.4,z,1.22,3.2,0x62d6c4,'holo');human(x,.7+(2-i)*.0,z,.55+i*.24,0xe8edf1,'wall')}box(x+(x<-39?1.9:-1.9),0,z,.3,1.3,.5,C.dk);box(x+(x<-39?2.07:-2.07),.8,z,.03,.4,.4,0x9cc5ee,'glow')}});
  for(const s of[-1,1]){box(-39+s*13.9,3.9,-24,.05,.12,26,0xff5a4a,'glow');desk(-39+s*7.5,-14.4,5.4,4)}box(-39,.0,-31,2.4,.85,1,0x59616a,'metal');box(-39,.85,-31,2.2,.12,.9,0xbfe0dc);cyl(-39,3.2,-31,.9,.12,0xffffff,'glow');for(const[x,z,a]of[[-40.6,-30,-P/2],[-37.4,-31.4,P/2],[-42,-27,P/2],[-36.2,-23,-P/2]])stand(x,z,a,0xffffff);
  // 기억 이식실
  box(-39,.005,-1,28,.02,17.4,0x2b3138);cyl(-45.5,0,-1,2.2,.8,0x3a4652,'metal');cyl(-45.5,.8,-1,1.9,.05,0xb48ae0,'glow');for(let i=0;i<30;i++){const a=i*2.4,q=.95*Math.sqrt(1-(i/15-1)**2*.8);sph(-45.5+q*Math.sin(a),1.5+i*.045,-1+q*1.2*Math.cos(a),.36,i%2?0xb48ae0:0x8f6fe0,'holo')}
  for(const z of[-6.2,4.6])for(const x of[-35,-31.4,-27.8]){box(x,.3,z,.9,.2,2,0x3a4652);box(x,.5,z-.8,.9,.9,.3,0x3a4652);cyl(x,0,z,.3,.3,C.dk);sit(x,z,0xbfe0dc,P);tor(x,1.75,z-.1,.42,.07,P/2,0,0xb48ae0,1,M.glow);box(x,1.8,z-.9,.08,.7,.08,C.dk);box(x+1.1,0,z-.6,.4,1.5,.4,C.w);box(x+1.1,1,z-.38,.34,.4,.02,0x9cc5ee,'glow')}for(let i=0;i<7;i++)rack(-52.4,-8+i*2.3);desk(-40,5.4,4,3);screen(-47,-9.6,5);screen(-31,-9.6,5);for(const[x,z,a]of[[-42.4,-1,P/2],[-33.2,-4.6,0],[-29.6,3,P]])stand(x,z,a,0xffffff);
  // 미확인 생명체 격리실
  box(-39,.005,16.4,28,.02,16.4,0xc9ccce);wall('x',17.5,-53.4,-24.9,{glass:1});for(const x of[-46.3,-39.2,-32.1])box(x,0,21,.4,4.6,7,0x59616a);for(let i=0;i<30;i++)box(-53+i*.96,.02,16.6,.5,.014,.6,i%2?0x2b3138:0xe8c84a);for(const x of[-49.8,-42.7,-35.6,-28.5]){box(x,3.9,17.3,2.4,.25,.1,0xff5a4a,'glow');box(x,.01,21,6.4,.02,6.6,0x3a4046);box(x-2.6,1,17.2,.5,.7,.1,C.dk);box(x-2.6,1.1,17.14,.4,.5,.02,0x9cc5ee,'glow')}
  {const eye=(x,y,z,k=.16,c=0xffe04a)=>{for(const s of[-1,1])sph(x+s*k*1.7,y,z,k,c,'glow')};
   sph(-49.8,0,21,1.5,0x5f9a5a);sph(-49.8,1.5,21,1,0x6fae6a);for(let i=0;i<7;i++){const a=i*.9;for(let k=0;k<5;k++)sph(-49.8+Math.sin(a)*(1.3+k*.35),0+Math.sin(k*1.2+i)*.12+.05,21+Math.cos(a)*(1.3+k*.28),.34-k*.05,0x5f9a5a)}eye(-49.8,2.5,20.15);sph(-49.8,2.2,20.02,.16,0xffe04a,'glow');
   for(let i=0;i<12;i++){const a=i*1.3;put('b','holo',-42.7+Math.sin(a)*1.1,i*.24,21+Math.cos(a)*1.1,.35,1.5+i%3*.5,.35,[0x7fb8ff,0xb48ae0][i%2],a)}sph(-42.7,1.3,21,.7,0xffffff,'glow');tor(-42.7,2,21,1.7,.04,1.2,.4,0x7fb8ff,1,M.glow);
   for(const s of[-1,1]){box(-35.6+s*.3,0,21,.16,1.1,.16,0xa9b3a6);box(-35.6+s*.55,1.0,21,.13,1.1,.13,0xa9b3a6)}box(-35.6,1.1,21,.7,1,.36,0xa9b3a6);put('s','wall',-35.6,2.1,21,.95,1.15,.95,0xb9c3b6);for(const s of[-1,1])put('s','wall',-35.6+s*.22,2.45,20.6,.3,.4,.2,0x14181d);
   sph(-28.5,.2,21.6,1.6,0x14141c);sph(-28.5,1.8,21.2,1,0x1c1c26);eye(-28.5,2.7,20.3,.2,0xff3a3a);for(let i=0;i<8;i++){const s=i<4?-1:1,k=i%4;box(-28.5+s*1.5,0,20.4+k*.8,.12,1.4,.12,0x14141c);box(-28.5+s*1,1.3,20.4+k*.8,1.1,.12,.12,0x14141c)}}
  desk(-48,12.6,5.4,4);desk(-32,12.6,5.4,4);for(const x of[-46.3,-39.2,-32.1])stand(x,15.6,P,0x1d2733);stand(-42.6,14.8,P,0xffffff);stand(-35.8,14.8,P,0xffffff);staffed=0;
  // 비밀 연구소: 로봇 격납실
  staffed=1;wall('x',-11.4,29.7,53.5,{doors:[[42,2.4]],solid:1});
  const robot=(x,z,c)=>{for(const s of[-1,1]){box(x+s*.5,0,z,.5,1.5,.6,0x59616a,'metal');box(x+s*.5,0,z+.15,.6,.22,1,C.dk);box(x+s*1.15,1.5,z,.4,1.5,.45,c,'metal');sph(x+s*1.15,2.7,z,.34,0x59616a,'metal')}box(x,1.5,z,1.7,1.5,1,c,'metal');box(x,2.1,z+.51,.5,.4,.03,C.blue,'glow');box(x,3.05,z,.8,.65,.7,0xe9edf2);box(x,3.25,z+.36,.56,.16,.02,C.blue,'glow');cyl(x,-.0,z,1.5,.06,0x3a4046)};
  TX=2.6;TZ=30;[[34,-34.5],[39,-34.5],[44,-34.5],[49,-34.5]].forEach(([x,z],i)=>robot(x,z,[0xe0e4e8,0xf0a040,0x3f6fae,0x6a1f2a][i]));for(const x of[36,42,48])for(const s of[-1,1])arm(x,-25+s*1.7,s);for(const x of[36,42,48]){box(x,0,-25,2.6,.85,1.1,0x59616a);box(x,.85,-25,.8,.3,.6,0xe0e4e8,'metal')}desk(38,-17,5,4);desk(46,-17,5,4);stand(34,-29.5,0,0xf0a040);stand(44,-30,0,0xf0a040);stand(39.6,-22,0,0xffffff);TX=TZ=0;
  // 입자 실험장
  wall('z',34,-11.4,24.7,{doors:[[6,2.4]],solid:1});tor(17,1.5,8,9,.55,P/2,0,0xc6cbd0);tor(17,1.5,8,9.02,.12,P/2,0,0x5aa2ff,1,M.glow);tor(17,2.06,8,9,.05,P/2,0,0x5aa2ff,1,M.glow);for(let i=0;i<12;i++){const a=i*.5236;box(17+9*Math.cos(a),0,8+9*Math.sin(a),.9,1.1,.9,0x3a4652,'metal')}cyl(17,0,8,3,.4,0x59616a,'metal');cyl(17,.4,8,2.5,.06,C.blue,'glow');sph(17,1.2,8,1.1,0x7fb8ff,'holo');sph(17,1.7,8,.6,0xffffff,'glow');for(const s of[-1,1])cyl(17,.4,8+s*2.3,.16,3,C.dk,'metal');for(const x of[8,17,26])desk(x,-6.5,5.6,4);for(const[x,z,a]of[[12,1.5,P/4*5],[22,14,P/4],[28.4,9,P/2],[5.5,8,-P/2]])stand(x,z,a,0xffffff);for(let i=0;i<5;i++)rack(32.6,12+i*2.2);screen(17,24.2,9,0x8fc0f2,P);
  // 극비 보관소
  for(let i=0;i<4;i++){const x=38+i*4.2,z=21;cyl(x,0,z,1.5,.35,0x59616a,'metal');tube(x,z,1.3,3.5);cyl(x,.35,z,1.22,3.1,[0xb48ae0,0x62d6c4][i%2],'holo');cyl(x,3.45,z,1.45,.35,0x59616a,'metal');sph(x,1.2+i*.12,z,.5,[0xb48ae0,0x7fa865][i%2],'holo')}
  TX=-2;TZ=-28.6;
  disc(44,1,3.4,9.6,1.5,9.6,0xb9c2c8);disc(44,1.5,3.4,6.4,1.1,6.4,0x8d979e);put('s','holo',44,2,3.4,3.4,2,3.4,0x62d6c4);sph(44,2.1,3.4,.5,0xffffff,'glow');for(let i=0;i<16;i++){const a=i*.3927;sph(44+4.4*Math.sin(a),1.62,3.4+4.4*Math.cos(a),.16,i%2?0x62d6c4:0xffe04a,'glow')}for(let i=0;i<3;i++){const a=i*2.094;box(44+2.6*Math.sin(a),0,3.4+2.6*Math.cos(a),.25,1.4,.25,C.dk,'metal')}cyl(44,.01,3.4,5.6,.02,0x3a4046);for(const[x,z]of[[37.6,-3],[50.4,-3],[37.6,10],[50.4,10]]){box(x,0,z,.2,4.5,.2,0xe8c84a,'metal');box(x,3.6,z,.8,.4,.4,0xffffff,'glow')}for(const[x,z,a]of[[38.6,1,-P/2],[49.8,3,P/2],[44,9.2,0],[41,-3.4,P]])stand(x,z,a,0xf0a040);TX=TZ=0;bench(42,-14.2,8);for(let i=0;i<4;i++)rack(52.4,-35+i*2.4);
 }
 staffed=1;for(const[y,h]of[[0,4.6],[4.6,7.28]]){for(const z of[-35.71,-32.09])box(21.6,y,z,3.62,h,.1,0xb9cbe0);box(19.79,y,-33.9,.1,h,3.62,0xb9cbe0);box(23.41,y||2.9,-33.9,.2,y?h:1.7,3.62,0xb9cbe0)}for(let i=0;i<5;i++)box(25+i*1.1,.005,-33.9,.6,.01,.5,C.blue);flush();
}
for(let i=WORKERS.length,k=0;i--;){const w=WORKERS[i];if(w.y==0&&w.x>11&&w.x<24.5&&w.z<-8&&k++>0)WORKERS.splice(i,1)} // 비밀 엘리베이터 근처는 한 사람만
{ // ========== 지하 1층: 주차장 · 식당 · 창고 ==========
 const g=root=new T.Group();scene.add(g);ups[9]=g;L={};Y0=FL[9];TX=TZ=0;staffed=1;const P=Math.PI,CO=0xb4b9bd,YL=0xe8c84a;
 fbox(0,-.3,-1.7,106,.3,52.8,0x8b9196);fbox(0,4.6,-1.7,106,.3,52.8,0xd5d9dc,[SH]);box(-53,0,-1.7,.4,4.6,52.8,CO);box(53,0,-25.15,.4,4.6,5.9,CO);box(53,0,5.45,.4,4.6,38.5,CO);box(53,4,-18,.4,.6,8.4,CO);box(0,0,24.7,106,4.6,.4,CO);box(-6.15,0,-28.1,93.7,4.6,.4,CO);box(48.75,0,-28.1,8.5,4.6,.4,CO);box(42.6,3.4,-28.1,3.8,1.2,.4,CO);for(const x of[38,42.6,47.2])for(const s of[-1,1])box(x+s*2,0,-27.85,.2,3.5,.16,0x7d848a,'metal');
 for(let x=-45;x<52;x+=9)for(const z of[-17.5,-3.5,13])if(!(x>13&&x<32&&z==-3.5)&&!(x>5&&x<34&&z==13))box(x,4.5,z,5,.05,.3,0xffffff,'glow');for(let x=-44;x<53;x+=12)for(const z of[-21,-8,15.5])if(!(x>13&&x<31&&z==-8)&&!(x>35&&x<44&&z==-8)){box(x,0,z,.7,4.6,.7,0xe6e8ea);box(x,.4,z,.74,.9,.74,YL)}
 const car=(x,z,c,s=1)=>CARS.push({x,y:FL[9],z,c,h:s>0?0:P}),cc=[0xe9edf2,0x24384f,0x8d949b,0x6a1f2a,0x2b3138,0x3f6fae,0xd9d2c4];
 const row=(z,xs,s)=>xs.forEach((x,i)=>{for(const e of[-1.5,1.5])box(x+e,.005,z,.1,.01,5,0xffffff);if((i*7+Math.abs(z)|0)%4)car(x,z,cc[(i*3+Math.abs(z)|0)%7],s)}),X=(a,b)=>{const q=[];for(let x=a;x<=b;x+=3)q.push(x);return q};
 row(-24.6,X(-50,26),-1);row(-11.4,X(-49,11),1);for(const[x,z]of[[45,-24.6],[49,-11.2]].slice(0,1)){for(const s of[-1,1]){box(x,.005,z+s*2.4,13,.01,.12,0xd8402f);box(x+s*6.5,.005,z,.12,.01,4.9,0xd8402f)}for(let i=0;i<9;i++)box(x-5.2+i*1.3,.005,z,.14,.01,5.2,0xd8402f,'wall',.6)}row(21.2,X(-50,4),1);row(21.2,X(37,50),1);row(8,X(-47,-22),1);row(8,X(-18,3),1);row(4.5,X(9,18),1);for(let x=-48;x<50;x+=5)box(x,.005,-18,1.8,.01,.16,YL);for(let x=-48;x<4;x+=5)box(x,.005,15,1.8,.01,.16,YL);for(let x=-48;x<12;x+=5)box(x,.005,-3,1.8,.01,.16,YL);
 // 승강장
 box(26,.004,3,9.4,.02,10,0xdfe4e7);wall('z',30.6,-2,8,{glass:1,doors:[[3,3]]});wall('x',-2,20.8,30.6,{doors:[[27.8,2.6]]});wall('x',8,20.8,33,{doors:[[27.8,2.6]]});wall('z',20.8,-2,8,{});shaft(4.6,1);for(const z of[-.6,6.6])box(22.6,0,z,3.4,4.6,1.2,C.w);box(26.4,4.5,3,4,.05,.3,0xffffff,'glow');
 // 보안 검문실: 승강장으로 가려면 반드시 지난다
 {const DK=0x3a4652,GU=0x1d2733;box(36,.004,3,10.6,.02,10,0xdfe4e7);wall('x',-2,30.6,41.4,{solid:1});wall('x',8,33,41.4,{glass:1});wall('z',41.4,-2,8,{glass:1,doors:[[3,3]]});box(36,4.5,3,6,.05,.3,0xffffff,'glow');
 for(const z of[1.65,4.35])box(36.4,0,z,.5,2.25,.18,DK,'metal');box(36.4,2.25,3,.5,.22,2.9,DK,'metal');box(36.68,2.3,3,.02,.1,.6,0x4fd07a,'glow');for(const[a,b]of[[-2,1.55],[4.45,8]]){const c=(a+b)/2,l=b-a;box(36.4,.12,c,.06,2.3,l,C.gl,'glass');box(36.4,0,c,.2,.12,l,DK,'metal');box(36.4,2.42,c,.16,.1,l,DK,'metal');box(36.4,1.15,c,.08,.1,l,0xff5a4a,'glow')}
 for(const z of[1.65,4.35]){box(34.2,0,z,1.6,1.1,.12,C.ti,'metal');box(34.2,1.1,z,1.64,.06,.16,C.blue,'glow')}
 box(36.4,0,6.3,3.4,.75,1.4,0x59616a,'metal');box(36.4,.75,6.3,1.4,.75,1.3,0xdfe3e6);box(36.4,.76,6.3,1.44,.5,1,C.dk);box(38.4,0,-.8,1.6,1.02,.8,DK);box(38.4,1.02,-.9,.8,.45,.05,C.dk);box(38.4,1.05,-.86,.72,.38,.02,0x9cc5ee,'glow');
 for(const[x,z]of[[31.4,-1.2],[40.6,7.2],[31.4,7.2],[44,-18]])sph(x,4.2,z,.3,0x14181d);
 // 차량 검문소
 box(49.4,0,-24.75,.4,4.6,6.3,CO);box(49.4,0,-14.2,.4,4.6,1.5,CO);box(51.2,0,-13.6,4,4.6,.4,CO);box(49.4,4,-18.25,.4,.6,7,CO);
 for(const z of[-21.4,-15.1])box(49.4,0,z,.6,3.9,.6,DK,'metal');box(49.4,3.5,-18.25,.7,.5,6.9,DK,'metal');for(const s of[-1,1])box(49.4+s*.36,3.65,-18.25,.02,.2,5.4,0x5aa2ff,'glow');for(const z of[-20,-16.5])box(48.95,3.2,z,.3,.25,.25,0x14181d);box(49.4,.004,-18.4,2.6,.015,3.8,0x2b3138);for(const s of[-1,1])box(49.4+s*.9,.012,-18.4,.1,.012,3.4,0x5aa2ff,'glow');for(let i=0;i<8;i++)box(47.2,.005,-20.4+i*.55,.5,.012,.28,i%2?0x14181d:YL);for(let i=0;i<4;i++)cyl(51.6,.002,-20.3+i*1.25,.16,.02,0xff5a4a,'glow');box(51.2,0,-14.3,.5,1.5,.5,DK);box(51.47,1,-14.3,.02,.35,.35,0x4fd07a,'glow');}
 // 전기차 충전기, 차량 출구
 for(let x=37;x<=50;x+=3){box(x,0,24.3,.4,1.5,.3,C.w);box(x,1,24.13,.25,.3,.02,0x4fd07a,'glow')}for(const s of[-1,1])box(52.6,0,-18+s*4,.5,4.2,.4,YL);box(46,0,-15.4,1.6,2.4,1.6,0x24384f);box(45.18,1.1,-15.4,.02,.9,1.2,0x9cc5ee,'glow');box(46,1,-16.4,.1,3.3,.1,0xd8402f);
 // 직원 식당 · 물품 창고
 wall('x',-13.6,14,41.4,{solid:1});wall('z',14,-13.6,-2,{solid:1});wall('x',-2,14,20.8,{solid:1});wall('z',41.4,-13.6,-2,{solid:1});box(27.7,.004,-7.8,27.2,.02,11.4,0xcfd3d6);for(const x of[15.6,18.6])for(const y of[0,1.1,2.2]){box(x,y+.95,-8,1.3,.06,8,0x7d848a,'metal');for(let i=0;i<7;i++)box(x,y,-11.5+i*1.15,.95,.55+rnd()*.35,.95,[0xb59f80,0x8fb3d9,0xc9a878,0xd9d2c4][Math.floor(rnd()*4)])}box(17.1,4.5,-8,.3,.05,5,0xffffff,'glow');wall('x',8,6,20.8,{solid:1});wall('z',6,8,24.5,{solid:1});wall('z',33,8,24.5,{glass:1});box(19.5,.004,16.3,27,.02,16.6,0xd9c9ad);grid(9.6,30,4.4,11.2,20,4.3,(x,z)=>{if(x>25&&x<30&&z<13)return;if((Math.abs(x-16)<2.2||Math.abs(x-28)<2.2)&&Math.abs(z-15.5)<1.6)return;table(x,z,4,.8)});box(18,0,22.9,17,1.05,1,0xe9e2d6);box(18,1.05,22.9,17.2,.06,1.2,C.dk);for(let i=0;i<8;i++)box(11.4+i*1.9,1.11,22.9,1.1,.16,.6,[0xd8a05a,0x7fa865,0xb5695a,C.ti][i%4]);box(18,2.8,24.2,13,.9,.08,0x9cc5ee,'glow');for(const x of[13,18,23])stand(x,24,0,0xffffff);for(const z of[11.5,16,20.5])for(const x of[11,19.5,28])box(x,4.5,z,4,.05,.3,0xfff0d8,'glow');plant(7.2,9.2);plant(31.8,9.2);wc(28.95,20,1,4.6);
 for(const x of[32.5,36,39.5])for(const y of[0,1.1,2.2]){box(x,y+.95,-8,1.3,.06,8,0x7d848a,'metal');for(let i=0;i<7;i++)box(x,y,-11.5+i*1.15,.95,.55+rnd()*.35,.95,[0xb59f80,0x8fb3d9,0xc9a878,0xd9d2c4][Math.floor(rnd()*4)])}for(const[x,z]of[[22.4,-11.8],[24.4,-11.8],[22.4,-9.8]]){box(x,0,z,1.4,.14,1.4,0xb59f80);box(x,.14,z,1.2,.9,1.2,0xc9a878);box(x,1.04,z,1,.7,1,0xd9d2c4)}desk(23.4,-5,3.4,2);for(const x of[24.5,30.5,37.8])box(x,4.5,-8,.3,.05,5,0xffffff,'glow');stand(29.6,-10,0,0xf0a040);stand(34.2,-5.2,P,0xf0a040);
 flush();
}
const cap=new T.Group();scene.add(cap);root=cap;L={};Y0=0;
{const a0=wingOf(5,-1),a1=wingOf(5,1),y=FL[5]+4.6;for(const[x0,x1,z0,z1]of[[-a0[0],-24,a0[1],a0[2]],[24,a1[0],a1[1],a1[2]],[-24,24,-29.6,-8]])fbox((x0+x1)/2,y,(z0+z1)/2,x1-x0,.2,z1-z0,0xf6f7f7,[EH]);lights(5);
 for(const x of[-12,-4,4,12])box(x,34.3,8,.5,.06,20,0xffffff,'glow')}
flush();slab.push(...cap.children);
const lid=root=new T.Group();scene.add(lid);L={};Y0=0;fbox(0,39.42,-19,48.6,.2,21.6,0xf6f7f7,[EH]);box(0,39.42,5.6,37.8,.2,28.4,0xf6f7f7);fbox(-21.7,39.42,-31.6,5.4,.2,4,0xf6f7f7);flush();slab.push(...lid.children);
const lid8=root=new T.Group();scene.add(lid8);L={};box(0,44.82,-19,48.6,.2,21.6,0xf6f7f7);box(0,44.82,5.6,37.8,.2,28.4,0xf6f7f7);box(-21.7,44.82,-31.6,5.4,.2,4,0xf6f7f7);flush();slab.push(...lid8.children);
return{XS,TG:M.tint,PC,SCR,WORKERS,AL,DOORS,HUMANS,ups,cap,lid,lid8,slab}}
