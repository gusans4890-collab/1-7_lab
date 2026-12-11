import * as T from 'three';import{setup,accumulate}from'/lib.js';import{RoundedBoxGeometry}from'three/addons/geometries/RoundedBoxGeometry.js';
const W=3840,H=2160;
const env=new T.Scene();env.background=new T.Color(0x8f9296);const sb=(x,y,z,w,h,i)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(i,i,i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,1,0);env.add(m)};
sb(-6,4,3,3,7,5);sb(6,3,2,1.2,7,4);sb(0,8,0,8,4,3.5);sb(5,2,-6,4,5,2);sb(0,2,9,1.5,6,.1);sb(8,1,5,3,6,.05);sb(-4,1,8,1.6,6,.06);
const ctx=setup(W,H,0xd9dbdd,env),{scene}=ctx;scene.environmentIntensity=.55;
const cer=new T.MeshPhysicalMaterial({color:0xf3f3f1,roughness:.32,clearcoat:.8,clearcoatRoughness:.12}),ti=new T.MeshStandardMaterial({color:0xb4b6b9,roughness:.34,metalness:1}),dk=new T.MeshPhysicalMaterial({color:0x16181b,roughness:.25,clearcoat:.6}),joint=new T.MeshStandardMaterial({color:0x25282b,roughness:.7}),blue=new T.MeshBasicMaterial({color:new T.Color(.18,.5,1.25)}),lens=new T.MeshPhysicalMaterial({color:0x0a1420,roughness:.04,clearcoat:1,metalness:.5}),matte=new T.MeshStandardMaterial({color:0xc9ccce,roughness:.75}),gl=new T.MeshPhysicalMaterial({color:0xcfe0ea,roughness:.05,transparent:true,opacity:.28,depthWrite:false});
const add=(g,m,x=0,y=0,z=0,p=scene)=>{const k=new T.Mesh(g,m);k.position.set(x,y,z);k.castShadow=m!=blue&&m!=gl;k.receiveShadow=m!=blue;p.add(k);return k};
const lathe=(pts,m)=>add(new T.LatheGeometry(pts.map(a=>new T.Vector2(...a)),160),m);
function rp(r0,r1,z,f){const o=[],A=[[r1-f,z-f,0],[r0+f,z-f,1],[r0+f,-z+f,2],[r1-f,-z+f,3]];A.forEach(([cr,cz,k])=>{for(let i=0;i<=8;i++){const a=(k*.5+i/16)*Math.PI;o.push([cr+f*Math.cos(a),cz+f*Math.sin(a)])}});return o}
const CY=1.42,EA=1.02,EB=1.36,pt=t=>[EA*Math.sin(t),CY+EB*Math.cos(t)],nm=t=>{const x=EB*Math.sin(t),y=EA*Math.cos(t),l=Math.hypot(x,y);return[x/l,y/l]};
function sweep(t0,t1,prof,m,grow=()=>0){const n=Math.max(12,Math.ceil((t1-t0)*60)),pos=[],idx=[],K=prof(0).length;for(let i=0;i<=n;i++){const t=t0+(t1-t0)*i/n,[x,y]=pt(t),[nx,ny]=nm(t);for(const[r,z]of prof(t))pos.push(x+nx*r,y+ny*r,z)}
 for(let i=0;i<n;i++)for(let j=0;j<K;j++){const a=i*K+j,b=i*K+(j+1)%K,c=a+K,d=b+K;idx.push(a,c,b,b,c,d)}
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();
 const mm=m.clone();mm.side=T.DoubleSide;add(g,mm);
 for(const i of[0,n]){const s=i*K,cp=[],ci=[];for(let j=0;j<K;j++)cp.push(...pos.slice((s+j)*3,(s+j)*3+3));for(let j=1;j<K-1;j++)ci.push(0,j,j+1);const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(cp,3));q.setIndex(ci);q.computeVertexNormals();add(q,mm)}}
// frame widens toward the base
const wd=t=>{const c=-Math.cos(t);return .2+.12*Math.max(0,c)**1.5},th=t=>.17+.09*Math.max(0,-Math.cos(t))**2;
const P=Math.PI;
sweep(-2.55,2.55,t=>rp(.012,th(t)-.014,wd(t)-.014,.02),joint);
const br=[-2.5,-1.75,-.95,0,.95,1.75,2.5];for(let i=0;i<6;i++)sweep(br[i]+.006,br[i+1]-.006,t=>rp(.02,th(t),wd(t),.05),cer);
sweep(-2.5,2.5,t=>rp(-.03,.03,wd(t)-.045,.012),ti);         // titanium inner band
sweep(-2.42,2.42,t=>rp(-.036,-.02,.1,.005),dk);              // sensor track
for(const s of[-1,1])sweep(-2.3,2.3,t=>rp(-.036,-.028,.004,.002).map(([r,z])=>[r,z+s*.118]),blue);
sweep(-2.45,2.45,t=>rp(th(t)-.006,th(t)+.006,.03,.005),ti);  // spine inlay
// sensor modules on the inner track
for(let i=-5;i<=5;i++){const t=i*.4,[x,y]=pt(t),[nx,ny]=nm(t),g=new T.Group();g.position.set(x-nx*.05,y-ny*.05,0);g.rotation.z=Math.atan2(nx,-ny);scene.add(g); // local +y points inward
 add(new RoundedBoxGeometry(.2,.06,.17,4,.022),i%2?cer:ti,0,0,0,g);add(new RoundedBoxGeometry(.17,.01,.14,3,.004),dk,0,.03,0,g);
 for(const u of i%2?[-.045,.045]:[0]){add(new T.CylinderGeometry(i%2?.032:.048,i%2?.036:.052,.02,48),ti,u,.038,0,g);add(new T.SphereGeometry(i%2?.026:.04,32,16),lens,u,.036,0,g)}
 add(new T.CylinderGeometry(.005,.005,.004,16),blue,.074,.037,.05,g)}
// platform
lathe([[0,0],[1.42,0],[1.44,.012],[1.44,.05],[1.425,.06],[0,.06]],joint);
lathe([[0,.06],[1.4,.06],[1.4,.07],[1.45,.075],[1.47,.095],[1.47,.15],[1.455,.18],[1.42,.197],[1.1,.2],[1.095,.19],[0,.19]],cer);
lathe([[1.02,.19],[1.02,.206],[1.03,.21],[1.085,.21],[1.095,.206],[1.095,.19]],ti);lathe([[0,.205],[1.0,.205],[1.012,.2],[1.012,.18]],matte);
for(const r of[.28,.52,.76])lathe([[r,.2055],[r+.004,.2062],[r+.008,.2055]],joint);
lathe([[.9,.206],[.903,.209],[.912,.209],[.915,.206]],blue);lathe([[1.4715,.118],[1.4725,.124],[1.4715,.13]],ti);
for(const s of[-1,1]){const f=add(new RoundedBoxGeometry(.13,.015,.24,3,.005),dk,s*.2,.206,.0);}
for(const s of[-1,1])add(new RoundedBoxGeometry(.5,.2,.74,6,.07),cer,s*.82,.26,0),add(new RoundedBoxGeometry(.51,.014,.75,3,.005),ti,s*.82,.2,0);
// approach step + operator console
add(new RoundedBoxGeometry(1.1,.09,.5,5,.03),cer,0,.045,1.5);add(new RoundedBoxGeometry(.98,.012,.4,3,.004),matte,0,.092,1.52);
{const g=new T.Group();g.position.set(2.0,0,.55);g.rotation.y=-.35;scene.add(g);add(new T.CylinderGeometry(.22,.235,.03,64),cer,0,.015,0,g);add(new T.CylinderGeometry(.21,.21,.008,64),ti,0,.034,0,g);add(new RoundedBoxGeometry(.11,1.1,.06,5,.025),ti,0,.57,0,g);
 const h=new T.Group();h.position.set(0,1.2,.03);h.rotation.x=-.4;g.add(h);add(new RoundedBoxGeometry(.5,.34,.028,5,.013),cer,0,0,0,h);add(new RoundedBoxGeometry(.47,.31,.006,3,.003),dk,0,0,.014,h);
 const ln=(pts)=>{const c=new T.CatmullRomCurve3(pts.map(([x,y])=>new T.Vector3(x,y,.019)));add(new T.TubeGeometry(c,80,.0014,6),blue,0,0,0,h)};ln([...Array(40)].map((_,i)=>[-.2+i*.0055,-.1+.02*Math.sin(i*.9)*Math.exp(-(((i-20)/9)**2))]));ln([...Array(40)].map((_,i)=>[-.2+i*.0055,-.04+.014*Math.sin(i*.45)]));
 for(const r of[.05,.075])add(new T.TorusGeometry(r,.0016,6,64),blue,.13,.03,.019,h);for(let i=0;i<7;i++)add(new T.BoxGeometry(.012,.01+.012*(i*5%4),.001),blue,-.19+i*.022,.07,.019,h)}
// studio cove
{const s=[];for(let i=0;i<=24;i++){const a=i/24*P/2;s.push([-4-3*Math.sin(a),3-3*Math.cos(a)])}const q=[[14,0],...s,[-7,14]],pos=[],ix=[];q.forEach(([z,y])=>pos.push(-30,y,z,30,y,z));for(let i=0;i<q.length-1;i++){const a=i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(ix);g.computeVertexNormals();const k=add(g,new T.MeshStandardMaterial({color:0xd3d5d7,roughness:.7,side:T.DoubleSide,envMapIntensity:.6}));k.castShadow=false}
const cam=new T.PerspectiveCamera(22,W/H,.1,60);cam.position.set(-4.6,2.55,8.6);cam.lookAt(.3,1.36,0);
accumulate(ctx,cam,{W,H,N:260,ext:9,nb:.012,hemi:.25,sun:[-.9,1.5,.9],soft:.55,si:.75,ki:.95});window.ready=1;
