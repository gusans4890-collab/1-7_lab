// Shared path-tracing toolkit: geometry batching, sky, progressive render, denoise, data-line overlay.
import{denoise}from'/denoise.js';import * as T from 'three';import{ShapedAreaLight,WebGLPathTracer,DenoiseMaterial}from'three-gpu-pathtracer';
import{mergeGeometries}from'three/addons/utils/BufferGeometryUtils.js';import{RoundedBoxGeometry}from'three/addons/geometries/RoundedBoxGeometry.js';
export{T,ShapedAreaLight};const PI=Math.PI;
export const std=(roughness,metalness=0,x={})=>new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness,metalness,...x});
export const phys=(roughness,metalness=0,x={})=>new T.MeshPhysicalMaterial({vertexColors:true,side:T.DoubleSide,roughness,metalness,...x});
export const glow=(hex,k)=>new T.MeshStandardMaterial({color:0,emissive:hex,emissiveIntensity:k,roughness:1,side:T.DoubleSide});
export class Kit{constructor(mats){this.m=mats;this.b={};this.s=17}
 rnd(){return(this.s=this.s*16807%2147483647)/2147483647}
 add(m,g,c=0xffffff,v=1){if(!this.m[m])throw Error('mat '+m);g=g.index?g.toNonIndexed():g;for(const k of Object.keys(g.attributes))if(k!='position'&&k!='normal'&&!(k=='color'&&c==null))g.deleteAttribute(k);
  if(c==null&&!g.attributes.color)c=0xffffff;if(c!=null){const q=new T.Color(c).multiplyScalar(v),n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++)a.set([q.r,q.g,q.b],i*3);g.setAttribute('color',new T.BufferAttribute(a,3))}
  (this.b[m]??=[]).push(g);return g}
 box(m,x,y,z,w,h,d,c,v,ry=0){const g=new T.BoxGeometry(w,h,d);if(ry)g.rotateY(ry);return this.add(m,g.translate(x,y+h/2,z),c,v)}
 rbox(m,x,y,z,w,h,d,r,c,ry=0){const g=new RoundedBoxGeometry(w,h,d,3,r);if(ry)g.rotateY(ry);return this.add(m,g.translate(x,y+h/2,z),c)}
 cyl(m,x,y,z,r,h,c,r2=r,open=false,seg=64){return this.add(m,new T.CylinderGeometry(r2,r,h,seg,1,open).translate(x,y+h/2,z),c)}
 ring(m,x,y,z,r,t,c,seg=128){return this.add(m,new T.TorusGeometry(r,t,12,seg).rotateX(PI/2).translate(x,y,z),c)}
 lathe(m,x,z,pts,c,seg=128,a0=0,a=2*PI){return this.add(m,new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),seg,a0,a).translate(x,0,z),c)}
 bar(m,a,b,r,c){const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),g=new T.CylinderGeometry(r,r,d.length(),16);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize()));return this.add(m,g.translate(...A.add(B).multiplyScalar(.5).toArray()),c)}
 arc(m,x,z,r,w,y,h,a0,a1,c,seg=48){const s=[];for(let i=0;i<seg;i++){const t=a0+(a1-a0)*(i+.5)/seg,l=r*(a1-a0)/seg*1.01;const g=new T.BoxGeometry(l,h,w);g.rotateY(t);g.translate(x+r*Math.sin(t),y+h/2,z+r*Math.cos(t));s.push(g)}return this.add(m,mergeGeometries(s),c)}
 meshes(){return Object.entries(this.b).map(([k,l])=>{const o=new T.Mesh(mergeGeometries(l.map(g=>{if(!g.attributes.normal)g.computeVertexNormals();return g})),this.m[k]);o.name=k;return o})}}
// ---- people
let H;export const loadHuman=async()=>H=await(await fetch('/human.json')).json();
export function part(pose,k,sc=1,x=0,y=0,z=0,ry=0){const d=H[pose][k],g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(d.p,3));g.setIndex(d.i);g.computeVertexNormals();return g.scale(sc,sc,sc).rotateY(ry).translate(x,y,z)}
export function colorBy(g,f){const p=g.attributes.position,a=new Float32Array(p.count*3),c=new T.Color();for(let i=0;i<p.count;i++){c.set(f(p.getX(i),p.getY(i),p.getZ(i)));a.set([c.r,c.g,c.b],i*3)}g.setAttribute('color',new T.BufferAttribute(a,3));return g}
export function person(K,x,z,ry,top,o={}){const pose=o.walk?'walk':'stand',sk=o.skin??0xc08d6f,hair=o.hair??0x2a211c,leg=o.leg??0x2c3138;const paint=g=>colorBy(g,(X,Y,Z)=>Y>1.685||(Y>1.58&&Z<.035&&Math.abs(X)<.12)?hair:Y<.085?0x22262a:sk);
 const s=o.s??1;const b=paint(part(pose,'body')).scale(s,s,s).rotateY(ry).translate(x,o.y??0,z);K.add('body',b,null);const u=colorBy(part(pose,'suit'),(X,Y)=>Y>.93?top:leg).scale(s*1.004,s,s*1.004).rotateY(ry).translate(x,o.y??0,z);K.add('cloth',u,null)}
// ---- overcast sky dome
export function sky({sun=[-.5,.6,.6],zen=[.62,.76,1],hor=[1.05,1.08,1.12],cloud=1.25,cover=.5,sunK=9,ground=.35}={}){const w=1024,h=512,d=new Float32Array(w*h*4);const s=new T.Vector3(...sun).normalize(),v=new T.Vector3();
 const hs=(x,y,z)=>{const n=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return n-Math.floor(n)},sm=t=>t*t*(3-2*t);
 const ns=(x,y,z)=>{const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z),a=sm(x-X),b=sm(y-Y),c=sm(z-Z),L=(p,q,t)=>p+(q-p)*t;return L(L(L(hs(X,Y,Z),hs(X+1,Y,Z),a),L(hs(X,Y+1,Z),hs(X+1,Y+1,Z),a),b),L(L(hs(X,Y,Z+1),hs(X+1,Y,Z+1),a),L(hs(X,Y+1,Z+1),hs(X+1,Y+1,Z+1),a),b),c)};
 const fb=(x,y,z)=>{let f=0,a=.5;for(let i=0;i<6;i++){f+=a*ns(x,y,z);x*=2.03;y*=2.03;z*=2.03;a*=.5}return f};
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const ph=(j+.5)/h*PI-PI/2,th=((i+.5)/w-.5)*2*PI;v.set(Math.cos(ph)*Math.cos(th),Math.sin(ph),Math.cos(ph)*Math.sin(th));const o=(j*w+i)*4;let c;
  if(v.y<0)c=[ground,ground,ground];else{const t=Math.pow(1-v.y,2.2);c=[0,1,2].map(k=>zen[k]*(1-t)+hor[k]*t);const k=1/(v.y+.16),n=fb(v.x*k*1.1+9,v.y*2,v.z*k*1.1+4),m=Math.min(1,Math.max(0,(n-(1-cover)+.12)/.3))*Math.min(1,v.y*9),lit=.62+.5*fb(v.x*k*2.2+3,7,v.z*k*2.2);c=c.map((q,x)=>q*(1-m)+cloud*lit*[.985,1,1.02][x]*m)}
  const g=Math.max(0,v.dot(s)),e=sunK*Math.pow(g,220)+.35*sunK*.1*Math.pow(g,8);d.set([c[0]+e,c[1]+e*.95,c[2]+e*.87,1],o)}
 const t=new T.DataTexture(d,w,h,T.RGBAFormat,T.FloatType);t.mapping=T.EquirectangularReflectionMapping;t.wrapS=T.RepeatWrapping;t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;return t}
// ---- render
export async function trace(o){const q=new URLSearchParams(location.search),W=+(q.get('w')||o.w),Hh=Math.round(W*o.h/o.w),N=+(q.get('n')||o.n);
 const R=new T.WebGLRenderer({preserveDrawingBuffer:true,antialias:true});R.setSize(W,Hh,false);R.toneMapping=T.NeutralToneMapping;R.toneMappingExposure=o.exp??1;document.body.append(R.domElement);R.domElement.style.width='100%';
 const{scene,cam}=o;cam.aspect=W/Hh;cam.updateProjectionMatrix();scene.updateMatrixWorld(true);cam.updateMatrixWorld(true);
 const pt=new WebGLPathTracer(R);pt.bounces=o.bounces??6;pt.transmissiveBounces=4;pt.filterGlossyFactor=.4;pt.tiles.set(o.tiles??3,o.tiles??3);pt.textureSize.set(64,64);pt.renderToCanvas=false;pt.minSamples=0;pt.dynamicLowRes=false;pt.rasterizeScene=false;pt.fadeDuration=0;pt.renderDelay=0;
 pt._pathTracer.material.setDefine('RANDOM_TYPE',0);pt.setScene(scene,cam);const t0=performance.now();window.prog='build';
 while(pt.samples<N){pt.renderSample();R.getContext().readPixels(0,0,1,1,6408,5121,new Uint8Array(4));window.prog=pt.samples.toFixed(1)+'/'+N+' '+((performance.now()-t0)/1000|0)+'s';await new Promise(r=>requestAnimationFrame(r))}
 const clean=denoise(R,scene,cam,pt.target.texture,W,Hh,o.dn);const dm=new DenoiseMaterial({map:clean,sigma:1,threshold:.02,kSigma:1});const qs=new T.Scene(),qc=new T.OrthographicCamera(-1,1,1,-1,0,1);qs.add(new T.Mesh(new T.PlaneGeometry(2,2),dm));dm.depthTest=dm.depthWrite=false;
 R.setRenderTarget(null);R.autoClear=false;R.clear();R.render(qs,qc);
 if(o.overlay){R.clearDepth();scene.traverse(x=>{if(x.name&&/glass|holo/.test(x.name))x.visible=false});scene.overrideMaterial=new T.MeshBasicMaterial({colorWrite:false,side:T.DoubleSide});const bg=scene.background;scene.background=null;R.render(scene,cam);scene.background=bg;scene.overrideMaterial=null;R.toneMapping=T.NoToneMapping;R.render(o.overlay,cam)}
 window.png=()=>R.domElement.toDataURL('image/png');window.ready=1}
// horizontal scan contours of an indexed mesh, as a LineSegments object
export function contours(g,step,hex,op,add=false,y0=0,y1=1e9){const p=g.attributes.position,ix=g.index,n=ix?ix.count:p.count,at=i=>ix?ix.getX(i):i,o=[];const P=[new T.Vector3(),new T.Vector3(),new T.Vector3()];
 for(let i=0;i<n;i+=3){for(let k=0;k<3;k++)P[k].fromBufferAttribute(p,at(i+k));const a=Math.max(y0,Math.min(P[0].y,P[1].y,P[2].y)),b=Math.min(y1,Math.max(P[0].y,P[1].y,P[2].y));for(let y=Math.ceil(a/step)*step;y<b;y+=step){const h=[];for(let k=0;k<3;k++){const u=P[k],v=P[(k+1)%3];if((u.y<y)!=(v.y<y)){const t=(y-u.y)/(v.y-u.y);h.push(u.x+(v.x-u.x)*t,y,u.z+(v.z-u.z)*t)}}if(h.length==6)o.push(...h)}}
 return lines(o,hex,op,add)}
export const lines=(o,hex,op=1,add=false)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(o,3));const l=new T.LineSegments(g,new T.LineBasicMaterial({color:hex,transparent:true,opacity:op,depthWrite:false,blending:add?T.AdditiveBlending:T.NormalBlending}));l.material.polygonOffset=true;return l};
