// Edge-aware a-trous denoiser guided by rasterised normals and albedo.
import * as T from 'three';
export function denoise(R,scene,cam,tex,W,H,{passes=4,sc=.5}={}){
 const mk=()=>new T.WebGLRenderTarget(W,H,{type:T.HalfFloatType,minFilter:T.NearestFilter,magFilter:T.NearestFilter});
 const gn=mk(),ga=mk();let a=mk(),b=mk();const tm=R.toneMapping,bg=scene.background,env=scene.environment;R.toneMapping=T.NoToneMapping;R.autoClear=true;
 scene.background=null;const hid=[],old=[];scene.traverse(o=>{if(o.isMesh){if(o.material.transparent){o.visible=false;hid.push(o)}else old.push([o,o.material])}});
 const nm=new T.MeshNormalMaterial({side:T.DoubleSide});for(const[o]of old)o.material=nm;R.setRenderTarget(gn);R.setClearColor(0,0);R.clear();R.render(scene,cam);
 for(const[o,m]of old)o.material=new T.MeshBasicMaterial({vertexColors:m.emissiveIntensity<=1||!m.emissive||m.emissive.getHex()==0?m.vertexColors:false,color:m.vertexColors?0xffffff:m.emissive??0xffffff,side:T.DoubleSide});R.setRenderTarget(ga);R.clear();R.render(scene,cam);
 for(const[o,m]of old)o.material=m;for(const o of hid)o.visible=true;scene.background=bg;
 const m=new T.ShaderMaterial({uniforms:{t:{value:tex},n:{value:gn.texture},al:{value:ga.texture},px:{value:new T.Vector2(1/W,1/H)},st:{value:1},sc:{value:sc},first:{value:1}},depthTest:false,depthWrite:false,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`
 uniform sampler2D t,n,al;uniform vec2 px;uniform float st,sc,first;varying vec2 u;
 vec3 lg(vec3 c){return log(1.+c*4.);} float L(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
 vec3 get(vec2 q){vec3 c=texture2D(t,q).rgb;return first>.5?min(c,vec3(8.)):c;}
 void main(){vec4 n0=texture2D(n,u);vec3 a0=texture2D(al,u).rgb;vec3 c0=get(u);
  // centre estimate: 3x3 mean, robust to single-pixel noise
  vec3 m=vec3(0.);float w0=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 q=u+vec2(x,y)*px;vec4 nq=texture2D(n,q);float w=pow(max(dot(nq.xyz*2.-1.,n0.xyz*2.-1.),0.),32.)*step(abs(nq.a-n0.a),.5)*exp(-dot(texture2D(al,q).rgb-a0,texture2D(al,q).rgb-a0)*200.);if(n0.a<.5)w=step(nq.a,.5);m+=lg(get(q))*w;w0+=w;}
  m=w0>0.?m/w0:lg(c0);vec3 s=vec3(0.);float ws=0.;
  for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec2 q=u+vec2(x,y)*px*st;vec4 nq=texture2D(n,q);vec3 aq=texture2D(al,q).rgb,cq=get(q);float k=exp(-float(x*x+y*y)/3.);
   if(n0.a<.5)k*=step(nq.a,.5);else k*=pow(max(dot(nq.xyz*2.-1.,n0.xyz*2.-1.),0.),48.)*step(.5,nq.a)*exp(-dot(aq-a0,aq-a0)*300.);
   vec3 d=lg(cq)-m;k*=exp(-dot(d,d)/(sc*sc*(first>.5?4.:1.)));s+=cq*k;ws+=k;}
  gl_FragColor=vec4(ws>1e-4?s/ws:c0,1.);}`});
 const qs=new T.Scene(),qc=new T.OrthographicCamera(-1,1,1,-1,0,1);qs.add(new T.Mesh(new T.PlaneGeometry(2,2),m));
 for(let i=0;i<passes;i++){m.uniforms.t.value=i?a.texture:tex;m.uniforms.st.value=1<<i;m.uniforms.first.value=i?0:1;m.uniforms.sc.value=sc*Math.pow(.65,i);R.setRenderTarget(b);R.render(qs,qc);[a,b]=[b,a]}
 R.setRenderTarget(null);R.toneMapping=tm;R.autoClear=false;return a.texture}
