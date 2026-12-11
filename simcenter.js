import{ShapedAreaLight,T,Kit,std,phys,glow,sky,trace,part,person,lines,loadHuman}from'/pt.js';
await loadHuman();const PI=Math.PI,scene=new T.Scene(),K=new Kit({conc:std(.8),floor:phys(.2),cer:phys(.22,0,{clearcoat:.6,clearcoatRoughness:.1}),ti:std(.3,.9),lamp:glow(0xffffff,1.3),soft:glow(0xfdfeff,1.1),blue:glow(0x4c97ff,1.6),glass:std(.03,.15,{transparent:true,opacity:.13}),panel:std(.05,0,{transparent:true,opacity:.3}),dark:phys(.15),seat:std(.8),scr:glow(0x10233c,1),body:std(.7),cloth:std(.9),holo:new T.MeshStandardMaterial({color:0x3a7bd0,emissive:0x2f7ff0,emissiveIntensity:.8,transparent:true,opacity:.4})});
const r=()=>K.rnd(),C=0xf2f1ee,R0=12,H=8.4,P=(R,a)=>[R*Math.sin(a),R*Math.cos(a)]; // angle 0 = toward camera, PI = rear
// floor & inlays
K.cyl('floor',0,-.2,0,24,.2,0xdcdbd8,24,false,128);for(const q of[4.4,7.6])K.lathe('ti',0,0,[[q,.002],[q+.03,.004],[q+.06,.002]],0x9da0a4);K.lathe('blue',0,0,[[3.6,.003],[3.62,.006],[3.64,.003]]);K.lathe('soft',0,0,[[11.4,.003],[11.45,.006],[11.5,.003]]);for(let k=0;k<12;k++){const a=k*PI/6;const g=new T.BoxGeometry(.02,.004,7);g.translate(0,.002,7.9).rotateY(a);K.add('ti',g,0xa6a9ac)}
// perimeter: glass drum between concrete fins, upper concrete drum, titanium rings
K.lathe('conc',0,0,[[R0,4.6],[R0,H],[R0+.5,H],[R0+.5,4.6],[R0,4.6]],C,160);
for(const[y,t]of[[.06,.06],[2.3,.035],[4.6,.11]])K.ring('ti',0,y,0,R0-.02,t,0xbfc1c4,160);K.ring('ti',0,6.5,0,R0-.1,.09,0xbfc1c4,160);K.ring('blue',0,4.42,0,R0-.08,.018,null,160);
for(let k=0;k<16;k++){const a=(k+.5)*PI/8,[x,z]=P(R0+.05,a);const solid=k%4==3;if(solid){K.arc('conc',0,0,R0+.25,.5,0,4.6,k*PI/8,(k+1)*PI/8,C,12)}else{if(k!=7)K.lathe('glass',0,0,[[R0,0],[R0,4.6]],0xb7cfdb,12,k*PI/8,PI/8)}const[x2,z2]=P(R0,k*PI/8);K.cyl('ti',x2,0,z2,.09,H-.6,0xbfc1c4)}
// outer rooms envelope
K.lathe('conc',0,0,[[20,0],[20,4.6]],0xe9e8e5,96);K.lathe('conc',0,0,[[20,4.6],[R0,4.6]],C,96);for(let k=0;k<16;k++){const[x,z]=P(16,(k+.5)*PI/8);K.box('lamp',x,4.5,z,2.6,.05,.25,null,1,(k+.5)*PI/8)}for(let k=0;k<4;k++){const a=(k*4+3)*PI/8;for(const q of[a,a+PI/8]){const g=new T.BoxGeometry(.2,4.6,7.6);g.translate(0,2.3,16).rotateY(q);K.add('conc',g,C)}}
// ceiling: stepped rings and luminous oculus
K.lathe('conc',0,0,[[R0+.4,H],[9.2,H],[9.2,H+.5],[5.4,H+.5],[5.4,H],[3.2,H],[3.2,H+.4],[0,H+.4]],C,160);K.lathe('soft',0,0,[[9.15,H+.42],[8.2,H+.42]],null,128);K.lathe('soft',0,0,[[6.4,H+.42],[5.45,H+.42]],null,128);K.lathe('lamp',0,0,[[2.9,H+.36],[0,H+.36]],null,128);
K.ring('ti',0,H-.05,0,9.2,.07,0xbfc1c4,160);K.ring('ti',0,H-.05,0,5.4,.07,0xbfc1c4,160);
// central scanner
K.lathe('cer',0,0,[[0,0],[2.9,0],[2.95,.04],[2.95,.14],[2.9,.18],[2.35,.18],[2.35,.3],[2.3,.34],[0,.34]],0xf4f4f2);K.ring('blue',0,.2,0,2.42,.014);K.lathe('ti',0,0,[[1.5,.341],[1.5,.352],[1.6,.352],[1.6,.341]],0xbfc1c4);K.cyl('dark',0,.335,0,1.45,.012,0x2a3036);K.lathe('blue',0,0,[[1.0,.348],[1.01,.352],[1.02,.348]]);
K.lathe('cer',0,0,[[1.35,3.5],[2.15,3.45],[2.32,3.55],[2.38,3.72],[2.3,3.92],[2.1,4.0],[1.45,3.98],[1.3,3.85],[1.28,3.62],[1.35,3.5]],0xf4f4f2);K.ring('blue',0,3.475,0,1.75,.02);K.lathe('ti',0,0,[[2.385,3.68],[2.395,3.72],[2.385,3.76]],0xbfc1c4);K.lathe('ti',0,0,[[1.27,3.6],[1.26,3.72],[1.27,3.86]],0x8d9094);
for(let k=0;k<24;k++){const[x,z]=P(1.75+(k%2?.2:-.2),k*PI/12);K.cyl('dark',x,3.43,z,.055,.06,0x12161a)}
for(let k=0;k<3;k++){const[x,z]=P(1.6,k*2.094+.5);K.bar('ti',[x,4,z],[x*1.4,H+.4,z*1.4],.06,0xbfc1c4)}
for(const a of[.85,-.85,PI-.85,PI+.85]){const[x,z]=P(2.05,a);K.rbox('cer',x,.3,z,.34,3.3,.26,.09,0xf4f4f2,a);const[xi,zi]=P(1.9,a);K.rbox('dark',xi,.55,zi,.16,2.75,.08,.03,0x15191d,a);const[xb,zb]=P(1.855,a);K.rbox('blue',xb,.6,zb,.012,2.6,.012,.003,null,a);for(let y=.8;y<3.2;y+=.4){const g=new T.SphereGeometry(.035,20,14);g.translate(xb,y,zb);K.add('dark',g,0x0b1118);K.cyl('ti',xb,y+.17,zb,.02,.03,0xbfc1c4)}}
// floating transparent displays + arc consoles
const graph=[],G=(x,y,z,a,w,h,kind)=>{const m=new T.Matrix4().makeRotationY(a).setPosition(x,y,z),v=new T.Vector3(),pt=(u,q)=>{v.set(u*w/2,q*h/2,.02).applyMatrix4(m);return[v.x,v.y,v.z]},s=(a1,b1,a2,b2)=>graph.push(...pt(a1,b1),...pt(a2,b2));
 for(const[p,q]of[[-.94,.9],[-.94,-.9]])s(p,q,.94,q);if(kind){const d=part('twin','suit'),dp=[];for(let i=0;i<60;i++){const t=i/60*2*PI,t2=(i+1)/60*2*PI;s(.5+.3*Math.cos(t)*h/w,.3+.3*Math.sin(t),.5+.3*Math.cos(t2)*h/w,.3+.3*Math.sin(t2))}for(let i=0;i<9;i++)s(.2+i*.08,-.7,.2+i*.08,-.7+.1+.4*((i*7%5)/5));
  const sil=[[0,.8],[.06,.72],[.05,.6],[.15,.52],[.19,.2],[.22,-.02],[.16,-.02],[.12,.3],[.1,0],[.1,-.75],[.03,-.75],[0,-.1]];for(let i=0;i<sil.length-1;i++)for(const q of[-1,1])s(-.5+q*sil[i][0],sil[i][1],-.5+q*sil[i+1][0],sil[i+1][1])}
 else for(let j=0;j<3;j++)for(let i=0;i<60;i++){const f=t=>.5-j*.5+.16*Math.sin(t*(9+j*5))*Math.exp(-((t-.1*j)**2)*2);const t=-.85+i*.028;s(t,f(t),t+.028,f(t+.028))}};
const disp=(R,a,y,w,h,kind)=>{const[x,z]=P(R,a),face=a;K.rbox('panel',x,y-h/2,z,w,h,.025,.012,0x5f88ad,face);K.rbox('ti',x,y-h/2-.05,z,w+.04,.05,.06,.015,0xbfc1c4,face);G(x,y,z,face,w,h,kind)};
for(const[a,k]of[[1.35,1],[-1.35,1],[2.35,0],[-2.35,0]]){const[x,z]=P(4.6,a);K.cyl('ti',x,0,z,.04,1.25,0xbfc1c4);K.cyl('cer',x,0,z,.3,.04,0xf4f4f2)}
const face=(R,a,y,w,h,kind)=>{const[x,z]=P(R,a),yaw=Math.atan2(0-x,9-z)*.8;K.rbox('panel',x,y-h/2,z,w,h,.025,.012,0x5f88ad,yaw);K.rbox('ti',x,y-h/2-.05,z,w+.04,.05,.06,.015,0xbfc1c4,yaw);G(x,y,z,yaw,w,h,kind)};
for(const[a,k]of[[1.35,1],[-1.35,1],[2.35,0],[-2.35,0]])face(4.6,a,1.8,1.7,1.05,k);
const desk=(a0,a1)=>{K.arc('cer',0,0,8.6,.85,.74,.07,a0,a1,0xf4f4f2);K.arc('cer',0,0,8.45,.08,.05,.69,a0,a1,0xe6e6e4);K.arc('blue',0,0,8.2,.015,.71,.015,a0,a1);const n=Math.round((a1-a0)/.22);for(let i=0;i<n;i++){const a=a0+(a1-a0)*(i+.5)/n,[x,z]=P(8.75,a);K.rbox('dark',x,.95,z,1.15,.5,.03,.01,0x141a20,a);K.cyl('ti',x,.81,z,.02,.2,0xbfc1c4);const[xs,zs]=P(8.73,a);const yaw=a+PI;G(xs,1.2,zs,yaw,1.1,.45,i%2);const[cx,cz]=P(9.7,a);K.cyl('ti',cx,0,cz,.04,.45,0xbfc1c4);K.cyl('ti',cx,0,cz,.28,.03,0xbfc1c4);K.rbox('seat',cx,.45,cz,.5,.1,.5,.05,0x7b858f,a);const[bx,bz]=P(9.95,a);K.rbox('seat',bx,.6,bz,.48,.55,.07,.03,0x7b858f,a)}};
desk(1.15,1.75);desk(-1.75,-1.15);
// personal profile stations: cubicles along rear left & right
for(const a of[2.15,2.42,-2.15,-2.42]){const[x,z]=P(9.6,a);K.arc('cer',x,z,.75,.06,0,2.1,a-1.5,a+1.5,0xeeeeec,20);K.rbox('seat',x,.42,z,.6,.1,.55,.04,0x6f7983,a);K.rbox('cer',x,0,z,.5,.42,.45,.04,0xf1f1ef,a)}
// digital twin room (rear centre, through the opening)
K.lathe('dark',0,-16,[[0,.2],[1.6,.2],[1.6,0]],0x20262c);K.ring('blue',0,.22,-16,1.4,.015);for(const p of['body','suit'])K.add('holo',part('twin',p,1.5,0,.25,-16),0xffffff);K.arc('scr',0,0,19.6,.1,.5,3.4,PI-.35,PI+.35,null);
// data analysis (right rear) & preparation room (left rear)
for(const s of[-1,1]){const a=PI-s*.75,[x,z]=P(16,a);if(s>0){K.rbox('cer',x,0,z,4,.8,1,.04,0xf1f1ef,a);for(let i=-1;i<2;i++){const[q,w]=P(15.8,a+i*.08);K.rbox('dark',q,.95,w,1.1,.6,.04,.01,0x161c22,a)}for(let i=-2;i<3;i++){const[q,w]=P(19,a+i*.06);K.rbox('dark',q,0,w,.95,2.3,.8,.02,0x2b3138,a);K.rbox('blue',q*.976,.6,w*.976,.02,1.2,.02,.004,null,a)}}else{K.rbox('seat',x,.3,z,2.2,.2,.9,.08,0xd2d7db,a);K.rbox('cer',x,0,z,1.8,.3,.7,.04,0xf1f1ef,a);for(let i=-2;i<3;i++){const[q,w]=P(19.3,a+i*.05);K.rbox('cer',q,0,w,.9,2.2,.6,.02,0xe9e9e6,a)}}}
for(const[x,z,a,c,w]of[[-3.8,1.2,1.6,0xeeeeec,0],[9.4,-2.6,-1.9,0xeeeeec,0],[-5.2,-7.6,.6,0x6a7580,1],[1.5,-13.5,2.9,0xeeeeec,0]])person(K,x,z,a,c,{walk:w});person(K,0,0,.35,0x7c858e,{y:.35,leg:0x7c858e});
K.meshes().forEach(m=>scene.add(m));scene.environment=sky({cover:0,sunK:0,zen:[.8,.85,.9],hor:[.8,.85,.9],ground:.6});scene.environmentIntensity=.5;const al=(x,y,z,w,h,i,tx,ty,tz,ci)=>{const l=new ShapedAreaLight(0xfbfdff,i,w,h);l.isCircular=!!ci;l.position.set(x,y,z);l.lookAt(tx,ty,tz);scene.add(l)};al(0,H+.2,0,5.6,5.6,9,0,0,.001,1);al(0,4.5,11.9,9,5,1.2,0,3,0);for(let k=1;k<7;k++){const[x,z]=P(16,(k+.5)*PI/4);al(x,4.45,z,3,3,2.6,x*1.001,0,z)}scene.background=new T.Color(0xe4e6e8);
// camera stands just inside the entrance side of the drum
const cam=new T.PerspectiveCamera(66,16/9,.1,100);cam.position.set(1.6,2.0,10.9);cam.lookAt(0,2,0);cam.setViewOffset(1920,1080,0,-70,1920,1080);
const ov=new T.Scene();ov.add(lines(graph,0xa8d3ff,.95));
trace({scene,cam,overlay:ov,w:1920,h:1080,n:260,exp:.82,dn:{sc:.4},bounces:6,tiles:3,sigma:3,thr:.08});
