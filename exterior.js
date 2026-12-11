import{T,Kit,std,phys,glow,sky,trace,person,loadHuman}from'/pt.js';import{build}from'/model.js';
await loadHuman();const scene=new T.Scene(),K=new Kit({solid:std(.82),metal:std(.36,.85),glow:glow(0xfff0d8,3),blue:glow(0x6fb0ff,2.5),glass:std(.03,.55,{transparent:true,opacity:.5}),stone:std(.6),water:phys(.02,0,{ior:1.4,specularIntensity:1}),leaf:std(.85,0,{side:T.DoubleSide}),bark:std(.9),body:std(.7),cloth:std(.9)});
const L=build();for(const k in L)for(const o of L[k]){if(o.c==0xb4b5b4)continue;const m=k=='glow'?(o.c==0x7db4ff?'blue':'glow'):k;K.box(m,(o.x0+o.x1)/2,o.y0,(o.z0+o.z1)/2,o.x1-o.x0,o.y1-o.y0,o.z1-o.z0,k=='glass'?0x6d8490:k=='metal'?0xc4c6c8:o.c,o.v)}
const r=()=>K.rnd();
// plaza paving, pools, lawns
K.box('stone',0,-.6,0,900,.1,900,0x8b927c);K.box('stone',0,-.5,60,190,.12,220,0xbdbab4);
for(let x=-92;x<92;x+=4)for(let z=44;z<164;z+=4){const pool=Math.abs(x+2)>13&&Math.abs(x+2)<47&&z>=56&&z<148;if(pool)continue;K.box('stone',x+2,-.06,z+2,3.96,.06,3.96,0xd6d3cc,.93+r()*.1)}
for(const s of[-1,1]){K.box('stone',s*30,-.5,102,34,.2,92,0x23292c);K.box('water',s*30,-.2,102,34,.1,92,0x1d2a30);for(const[x,z,w,d]of[[s*12.8,102,.5,93],[s*47.2,102,.5,93],[s*30,55.8,35,.5],[s*30,148.2,35,.5]])K.box('stone',x,-.1,z,w,.28,d,0xe2e0db);
 K.box('blue',s*12.5,-.0,102,.05,.03,92);
 K.box('stone',s*70,-.02,96,26,.35,86,0x76805f);K.box('stone',s*56.6,-.02,96,.5,.6,86,0xe6e4df);
 for(let i=0;i<2600;i++){const x=s*(57.5+r()*25),z=54+r()*84,h=.4+r()*.7,a=r()*3.14,g=new T.PlaneGeometry(.5,h);g.translate(0,h/2,0).rotateX((r()-.5)*.6).rotateY(a).translate(x,.3,z);K.add('leaf',g,[0x8d9468,0x7b865c,0xa39f74][i%3])}}
const tree=(x,z,h)=>{K.cyl('bark',x,0,z,.22,h*.5,0x5f564c,.12);for(let b=0;b<6;b++){const a=b*1.05+r();K.bar('bark',[x,h*.35,z],[x+Math.cos(a)*h*.22,h*(.6+r()*.2),z+Math.sin(a)*h*.22],.06,0x5f564c)}
 for(let i=0;i<900;i++){const u=r()*6.283,v=Math.acos(2*r()-1),q=Math.cbrt(.25+.75*r()),s=.35+r()*.35,g=new T.PlaneGeometry(s,s*.7);g.rotateX(r()*3).rotateY(r()*6).translate(x+h*.3*q*Math.sin(v)*Math.cos(u),h*.68+h*.3*q*Math.cos(v),z+h*.3*q*Math.sin(v)*Math.sin(u));K.add('leaf',g,[0x55663f,0x657548,0x4a5a39][i%3])}};
for(const[x,z,h]of[[60,62,11],[66,84,10],[62,108,12],[-72,58,11],[-78,84,12],[78,66,12],[-82,62,11],[84,30,13],[92,6,14],[-86,24,13],[-94,-8,14]])tree(x,z,h);
for(let i=0;i<3200;i++){const a=-2.9+r()*2.8,R=230+r()*90,h=8+r()*9,x=Math.cos(a)*R,z=Math.sin(a)*R*.9,g=new T.IcosahedronGeometry(h*.6,0);g.scale(1.3,1,1.3).translate(x,h*.4,z);K.add('leaf',g,[0x66735f,0x707d68,0x5c6a56][i%3])}
for(const[x,z,ry]of[[-6,120,0],[6,100,0],[-9,76,0]])K.box('stone',x,.0,z,.9,.45,5,0xe6e4df);
for(const[x,z,a,c,w]of[[-2,112,3.1,0xe9e9e6,1],[-.8,112.6,3.2,0x4a5563,1],[4,84,0,0x2f3944,1],[2,66,3.1,0xdedfdd,1],[-5,58,.2,0x5a6672,0],[-4,58.4,3.6,0xe9e9e6,0],[8,52,1.2,0x3c4650,1],[-52,114,1.5,0x6a7480,1]])person(K,x,z,a,c,{walk:w});
K.meshes().forEach(m=>scene.add(m));const e=sky({sun:[-.75,.62,.75],cover:.72,cloud:1.15,sunK:26,zen:[.42,.56,.8],hor:[.92,.95,1]});scene.environment=e;scene.background=e;
// shifted lens: level camera keeps verticals straight
const cam=new T.PerspectiveCamera(33,16/9,1,1200);cam.position.set(-66,12,186);cam.lookAt(-4,12,0);cam.updateMatrixWorld();cam.position.y=15;
cam.setViewOffset(1920,1080,0,-110,1920,1080);trace({scene,cam,w:1920,h:1080,n:200,dn:{sc:.25},exp:.9,bounces:6,tiles:3,sigma:2,thr:.06});
