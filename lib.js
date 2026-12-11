import * as T from 'three';
export function setup(W,H,bg,env){
 const R=new T.WebGLRenderer({antialias:false,preserveDrawingBuffer:true});R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;
 const scene=new T.Scene();scene.background=new T.Color(bg);
 if(env){const p=new T.PMREMGenerator(R);scene.environment=p.fromScene(env,.02).texture;}
 return{R,scene}}
const hal=(i,b)=>{let f=1,r=0;while(i>0){f/=b;r+=f*(i%b);i=Math.floor(i/b)}return r};
export function accumulate({R,scene},cam,o){const{W,H,N}=o;
 const li=new T.DirectionalLight(0xffffff,1);li.castShadow=true;li.shadow.mapSize.set(4096,4096);const e=o.ext;
 Object.assign(li.shadow.camera,{left:-e,right:e,top:e,bottom:-e,near:.1,far:e*6});li.shadow.normalBias=o.nb;li.shadow.bias=-.0003;scene.add(li,li.target);
 scene.add(new T.HemisphereLight(0xf4f7ff,0xe0ded9,o.hemi));
 const P={minFilter:T.NearestFilter,magFilter:T.NearestFilter},fr=new T.WebGLRenderTarget(W,H,{...P,type:T.HalfFloatType}),ac=new T.WebGLRenderTarget(W,H,{...P,type:T.FloatType,depthBuffer:false});
 R.getContext().getExtension('EXT_float_blend');const qs=new T.Scene(),qc=new T.OrthographicCamera(-1,1,1,-1,0,1);
 const qm=new T.ShaderMaterial({uniforms:{t:{value:null},w:{value:1},s:{value:0}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform sampler2D t;uniform float w,s;varying vec2 u;void main(){vec3 c=min(texture2D(t,u).rgb,vec3(6.))*w;if(s>.5){vec3 k=c;k=mix(k,.7+.3*(1.-exp(-(k-.7)/.3)),step(.7,k));c=mix(12.92*k,1.055*pow(max(k,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,k));}gl_FragColor=vec4(c,1.);}',depthTest:false,depthWrite:false,transparent:true});
 qs.add(new T.Mesh(new T.PlaneGeometry(2,2),qm));
 R.setRenderTarget(ac);R.setClearColor(0,1);R.clear();
 for(let n=0;n<N;n++){const sun=n%2==0,k=n>>1,a=hal(k+1,2),b=hal(k+1,3),v=new T.Vector3();
  if(sun){v.set(...o.sun).normalize().add(new T.Vector3((a-.5)*o.soft,(b-.5)*o.soft*.5,(hal(k+1,5)-.5)*o.soft));li.intensity=2*o.si;li.color.set(0xfffaf3)}
  else{const r=Math.sqrt(a),p=6.28318*b;v.set(r*Math.cos(p),Math.sqrt(1-a)+.06,r*Math.sin(p));li.intensity=2*o.ki;li.color.set(0xeef4ff)}
  li.position.copy(v.normalize().multiplyScalar(e*2.5));cam.setViewOffset(W,H,hal(n+1,2)-.5,hal(n+1,3)-.5,W,H);
  R.autoClear=true;R.setRenderTarget(fr);R.render(scene,cam);R.autoClear=false;R.setRenderTarget(ac);
  qm.blending=T.CustomBlending;qm.blendSrc=qm.blendDst=T.OneFactor;qm.uniforms.t.value=fr.texture;qm.uniforms.w.value=1/N;qm.uniforms.s.value=0;R.render(qs,qc);}
 R.setRenderTarget(null);qm.blending=T.NoBlending;qm.uniforms.t.value=ac.texture;qm.uniforms.w.value=1;qm.uniforms.s.value=1;R.render(qs,qc);
 window.png=()=>R.domElement.toDataURL('image/png');}
