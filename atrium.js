import{T,Kit,std,phys,glow,sky,trace,part,person,contours,lines,loadHuman}from'/pt.js';
await loadHuman();const scene=new T.Scene(),K=new Kit({conc:std(.8),stone:phys(.14),ti:std(.32,.9),glow:glow(0xfff4e4,1.6),blue:glow(0x4c97ff,1.8),glass:std(.03,.2,{transparent:true,opacity:.14}),holo:new T.MeshStandardMaterial({color:0x1d4a80,emissive:0x1b63d0,emissiveIntensity:.4,transparent:true,opacity:.65}),dark:std(.3),wood:std(.6),leaf:std(.85,0,{side:T.DoubleSide}),body:std(.7),cloth:std(.9),scr:glow(0x8fc3ff,1.2)});
const r=()=>K.rnd(),C=0xf1f0ed;
// floor
K.box('stone',0,-.3,-4,48,.2,66,0x777777);for(let x=-24;x<24;x+=2.4)for(let z=-34;z<26;z+=2.4)K.box('stone',x+1.2,-.1,z+1.2,2.385,.1,2.385,0xa5a29c,.94+r()*.1);
for(const s of[-1,1])K.box('blue',s*7,.0,-4,.04,.008,50);
// side walls: five gallery levels with glazed laboratory fronts
const lv=[6.4,12,17.6,23.2];
for(const s of[-1,1]){K.box('conc',s*24.5,0,-4,.6,32,60,C);
 for(const[i,y]of lv.entries()){K.box('conc',s*19.4,y-1.0,-4,9,1.0,60,C);K.box('glow',s*15.6,y-1.04,-4,.12,.04,58);K.box('glass',s*15,y,-4,.04,1.15,58,0xbcd0da);K.box('ti',s*15,y+1.15,-4,.08,.06,58,0xb9bcc0);
  for(let z=-31;z<24;z+=4){K.box('ti',s*20,y,z,.14,4.6,.14,0xb0b3b7);K.box('glass',s*20,y,z+2,.04,4.6,3.86,0x9fb9c6);if(r()<.8)K.box('glow',s*22,y+4.2,z+2,2.4,.05,.22);if(r()<.6){K.box('conc',s*22,y,z+2,1.2,.95,2.6,0xe4e3e0);K.box('scr',s*22.4,y+1.1,z+2,.04,.6,1)}}
  for(let z=-31;z<24;z+=8)K.box('conc',s*20.3,y,z,.9,4.6,.5,C)}
 // ground floor corridors into the laboratory wings
 for(const z of[-26,-15,-4,7,18]){K.box('conc',s*18.6,0,z+3.6,.5,5.4,3.4,C);K.box('ti',s*18.6,0,z-2.2,.6,4.2,.14,0xb0b3b7);K.box('ti',s*18.6,0,z+1.9,.6,4.2,.14,0xb0b3b7);K.box('conc',s*18.6,4.2,z,.5,1.2,4.2,C);K.box('glow',s*21.2,4.6,z,4,.05,.16);K.box('glass',s*24,0,z,.05,4.2,4,0x9fb9c6);K.box('glow',s*18.3,4.1,z,.04,.04,3.8)}
 for(let z=-30;z<24;z+=9)K.cyl('ti',s*14.2,0,z+1,.42,31,0xc2c4c7);
 for(let z=-32;z<26;z+=3)K.box('conc',s*24.1,28.8,z,.3,3,2.96,C,.97+r()*.05)}
// rear: structural glass wall, bridges
for(let x=-24;x<=24;x+=3)K.box('ti',x,0,-32,.16,32,.7,0xb6b9bd);for(let y=4;y<32;y+=4)K.box('ti',0,y,-32,48,.12,.3,0xb6b9bd);K.box('glass',0,0,-32,48,32,.05,0x9fb9c6);
for(const y of[6.4,17.6]){K.box('conc',0,y-1,-24,31,1,5,C);K.box('glow',0,y-1.04,-21.8,30,.04,.1);for(const z of[-21.5,-26.5])K.box('glass',0,y,z,30,1.15,.04,0xbcd0da),K.box('ti',0,y+1.15,z,30,.06,.08,0xb9bcc0)}
for(const s of[-1,1]){K.box('conc',s*10,0,-28.5,9,5.3,.5,C)}K.box('glass',0,0,-28.5,11,5.3,.06,0x8fb4cc);K.box('ti',0,0,-28.5,.1,5.3,.2,0xb0b3b7);
// floating stairs up to the first bridge
for(const s of[-1,1]){const n=32,z0=-4,z1=-21.5;for(let i=0;i<n;i++){const t=(i+.5)/n;K.box('conc',s*10.3,t*6.4-.16,z0+(z1-z0)*t,3.6,.16,.62,0xeceae6)}
 for(const q of[-1,1]){const x=s*10.3+q*1.86;const sh=new T.Shape([[z0+.3,-.3],[z1,6.1],[z1,6.5],[z0+.3,.15]].map(p=>new T.Vector2(...p)));const g=new T.ExtrudeGeometry(sh,{depth:.08,bevelEnabled:false}).rotateY(-Math.PI/2).translate(x,0,0);K.add('ti',g,0xb4b7bb);
  const gs=new T.Shape([[z0+.3,.15],[z1,6.5],[z1,7.5],[z0+.3,1.2]].map(p=>new T.Vector2(...p)));K.add('glass',new T.ExtrudeGeometry(gs,{depth:.03,bevelEnabled:false}).rotateY(-Math.PI/2).translate(x,0,0),0xbcd0da);K.bar('ti',[x,1.2,z0+.3],[x,7.5,z1],.03,0xb9bcc0)}}
// skylight
for(let x=-24;x<=24;x+=4)K.box('ti',x,31,-4,.22,1.4,60,0xd5d7d9);for(let z=-32;z<=24;z+=4)K.box('ti',0,31.2,z,48,1,.2,0xd5d7d9);for(let z=-32;z<=24;z+=2)K.box('ti',0,32,z,48,.1,.07,0xd5d7d9);
// centrepiece: full-body volumetric display
const CZ=-7;K.lathe('conc',0,CZ,[[0,0],[5.2,0],[5.2,.2],[4.5,.2],[4.5,.4],[3.9,.4],[3.9,.6],[0,.6]],0xeceae6);K.ring('blue',0,.61,CZ,3.2,.03);K.cyl('dark',0,.6,CZ,2.9,.04,0x15191d);K.ring('ti',0,.64,CZ,2.92,.06,0xb9bcc0);K.ring('blue',0,.03,CZ,5.22,.015);
K.lathe('ti',0,CZ,[[2.5,9],[3.2,9],[3.25,9.1],[3.25,9.7],[3.1,9.8],[2.6,9.8],[2.5,9.6],[2.5,9]],0xc4c6c9);K.ring('blue',0,8.98,CZ,2.85,.025);for(let k=0;k<4;k++){const a=.785+k*1.571;K.cyl('ti',3.05*Math.cos(a),.6,CZ+3.05*Math.sin(a),.07,8.4,0xc4c6c9);K.bar('ti',[3*Math.cos(a),9.8,CZ+3*Math.sin(a)],[3*Math.cos(a),31,CZ+3*Math.sin(a)],.02,0x9a9da0);for(const y of[2,4,6,8])K.box('dark',2.96*Math.cos(a),y,CZ+2.96*Math.sin(a),.2,.35,.2,0x23282d)}
K.lathe('glass',0,CZ,[[2.75,.64],[2.75,9]],0xc4d8e2);
K.arc('dark',0,CZ,2.8,.06,.64,8.3,Math.PI-.85,Math.PI+.85,0x1b242c);const hs=4;for(const p of['body','suit']){K.add('holo',part('twin',p,hs,0,.9,CZ),0xffffff)}
// furniture, planting, people
K.rbox('conc',-9.6,0,6,5.4,1.1,1,.06,0xf2f1ee);K.rbox('ti',-9.6,1.1,6,5.6,.05,1.15,.02,0xc4c6c9);K.box('blue',-9.6,.12,6.51,5,.03,.01);
for(const[x,z]of[[8.6,5],[8.6,1.5]]){K.rbox('conc',x,0,z,4.2,.4,1.1,.05,0xf0efec);K.rbox('wood',x,.4,z,4.1,.06,1,.02,0xb79a78)}
for(const[x,z]of[[11.8,-1.5],[-11.8,-.5]]){K.cyl('conc',x,0,z,1.3,.7,0xeceae6);K.cyl('wood',x,.7,z,.09,2.4,0x6a5a4a);for(let i=0;i<1100;i++){const u=r()*6.283,v=Math.acos(2*r()-1),q=1.55*Math.cbrt(.2+.8*r()),g=new T.PlaneGeometry(.22,.12);g.rotateX(r()*3).rotateY(r()*6).translate(x+q*Math.sin(v)*Math.cos(u),3.8+q*Math.cos(v),z+q*Math.sin(v)*Math.sin(u));K.add('leaf',g,[0x566b40,0x668049,0x4b5e3a][i%3])}}
for(const[x,z,a,c,w,y]of[[-3.6,2.6,2.8,0xe8e9ea,0],[-2.8,2.2,-2.7,0x3d4854,0],[4.8,5.6,2.7,0xe8e9ea,1],[-9.2,4.8,0,0x5b6670,0],[6.2,-3.2,-1.9,0x6c7680,0],[-6.4,-6,1.6,0xdfe1e3,0],[12,-12,3,0x49535e,1],[-12,-17,.4,0xe8e9ea,1],[3,-19,.2,0x3d4854,1],[-4,-24,.3,0xe8e9ea,0,6.4],[2.5,-23,.1,0x4f5963,1,6.4],[16.5,-12,-1.4,0x4f5963,0,6.4],[-16.4,-3,1.2,0xe8e9ea,0,12]])person(K,x,z,a,c,{walk:w,y});
K.meshes().forEach(m=>scene.add(m));const e=sky({sun:[.35,1,.1],cover:.55,cloud:1.25,sunK:14,zen:[.7,.85,1.1],hor:[1.2,1.22,1.25],ground:.7});scene.environment=e;scene.background=e;
// daylight fill behind the camera from the glazed entrance front
const fill=new T.RectAreaLight(0xf4f8ff,1.6,44,26);fill.position.set(0,14,26);fill.lookAt(0,10,0);scene.add(fill);
const cam=new T.PerspectiveCamera(62,16/9,.1,300);cam.position.set(-1.2,1.75,15.5);cam.lookAt(0,1.75,-7);
cam.setViewOffset(1920,1080,0,-250,1920,1080);
const ov=new T.Scene();for(const p of['body','suit'])ov.add(contours(part('twin',p,hs,0,.9,CZ),.1,0xbfe0ff,.35));
trace({scene,cam,overlay:ov,w:1920,h:1080,n:300,dn:{sc:.4},exp:.95,bounces:7,tiles:3,sigma:3,thr:.08});
