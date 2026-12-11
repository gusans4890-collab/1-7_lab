import{T,Kit,std,phys,glow,sky,trace,part,colorBy,contours,lines,loadHuman}from'/pt.js';
await loadHuman();const scene=new T.Scene();
const K=new Kit({skin:phys(.48,0,{clearcoat:.06,clearcoatRoughness:.4}),suit:phys(.62,0,{sheen:.4,sheenRoughness:.5,sheenColor:new T.Color(0xdfe6ee)}),eye:phys(.06),bg:std(.75),metal:std(.3,1),cer:phys(.25),blue:glow(0x3f8cff,1.6)});
const b=part('twin','body'),s=part('twin','suit'),e=part('twin','eyes');
// paint skin, hood and features by anatomical position
const ex=.0335,ey=1.640;
K.add('skin',colorBy(b,(x,y,z)=>{const ax=Math.abs(x);if(y<.14)return 0x6d767f;if(y>1.50&&!(ax>.066&&y>1.59&&y<1.675&&z>.02)&&(y>1.712-Math.max(0,ax-.035)*.9||z<.052))return 0x77808a;const by=1.6605-Math.abs(ax-.034)*.12;if(Math.abs(y-by)<.0026&&ax>.016&&ax<.05&&z>.1)return 0x7a5a46;return 0xc9997c}),null);
K.add('suit',colorBy(s,(x,y,z)=>{const ax=Math.abs(x);if(y<.12)return 0x5d666f;return 0x6d767f}),null);
K.add('eye',colorBy(e,(x,y,z)=>{const d=Math.hypot(Math.abs(x)-.0312,y-ey);return z>.13?(d<.0028?0x0b0a09:d<.0065?0x4a3426:0xe6e2dd):0xe6e2dd}),null);
K.lathe('cer',0,0,[[0,-.05],[.62,-.05],[.64,-.04],[.64,-.018],[.625,-.006],[0,-.006]],0xeeeeec);K.ring('metal',0,-.008,0,.6,.006,0xb9bcc0);K.ring('blue',0,-.006,0,.5,.0025);
K.box('bg',0,-.06,0,40,.01,40,0xd4d7da);K.box('bg',0,-1,-3.2,40,12,.1,0xd4d7da);
K.meshes().forEach(m=>scene.add(m));
const env=sky({sun:[-.6,.7,.8],zen:[.75,.78,.82],hor:[.8,.82,.85],cover:0,sunK:22,ground:.5});scene.environment=env;scene.background=new T.Color(0xcfd3d7);
const key=new T.RectAreaLight(0xffffff,5,1.6,2.6);key.position.set(-2.4,2.4,3);key.lookAt(0,1,0);scene.add(key);const rim=new T.RectAreaLight(0xbcd8ff,6,.6,2.4);rim.position.set(2.2,1.8,-1.4);rim.lookAt(0,1.1,0);scene.add(rim);
const cam=new T.PerspectiveCamera(8.2,2/3,.1,60);cam.position.set(0,.95,14.6);cam.lookAt(0,.885,0);
const ov=new T.Scene();const blue=0x1f7bea;
const half=(g,f)=>{const p=g.toNonIndexed(),a=p.attributes.position,o=[];for(let i=0;i<a.count;i+=3){if(f(a.getX(i),a.getY(i),a.getZ(i)))for(let k=0;k<3;k++)o.push(a.getX(i+k),a.getY(i+k),a.getZ(i+k))}const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(o,3));return q};
for(const[gi,g]of[part('twin','body',1.002),part('twin','suit',1.003)].entries()){g.translate(0,0,.004);
 const r=half(g,(x,y)=>x>0&&y<1.5&&(gi?true:(x>.27&&y<1.0&&y>.6)));const w=new T.Mesh(r,new T.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;void main(){vec3 n=normalize(cross(dFdx(p),dFdy(p)));float f=pow(1.-abs(n.z),1.5);float e=smoothstep(0.,.05,p.x)*smoothstep(1.5,1.38,p.y);gl_FragColor=vec4(mix(vec3(.55,.8,1.),vec3(.1,.42,.95),f),e*(.22+.5*f));}'}));ov.add(w);
 ov.add(contours(r,.012,0xd6ecff,.55));}
// scan plane, brackets, ticks (no glyphs)
const L=[],seg=(...a)=>L.push(...a);for(let i=0;i<=72;i++){const y=i*.025,l=i%8==0?.035:i%4==0?.022:.011;for(const sx of[-1,1])seg(sx*.565,y,0,sx*(.565-l),y,0)}for(const sx of[-1,1]){seg(sx*.565,0,0,sx*.565,1.8,0)}ov.add(lines(L,0x2f6fb8,.75));
const A=[];const arc=(r,a0,a1,cy)=>{for(let i=0;i<60;i++){const u=a0+(a1-a0)*i/60,v=a0+(a1-a0)*(i+1)/60;A.push(r*Math.sin(u),cy+r*Math.cos(u),0,r*Math.sin(v),cy+r*Math.cos(v),0)}};for(const sg of[-1,1]){arc(.5,sg*1.15,sg*2.0,1.02);arc(.475,sg*1.3,sg*1.75,1.02)}ov.add(lines(A,blue,.7));
const N=[],dot=[];for(const[x,y]of[[0,1.43],[.17,1.4],[.255,1.12],[.1,.94],[.1,.48],[-.17,1.4],[-.1,.48],[0,1.18]]){dot.push([x,y]);for(let i=0;i<40;i++){const u=i/40*6.2832,v=(i+1)/40*6.2832,r=.016;N.push(x+r*Math.cos(u),y+r*Math.sin(u),.3,x+r*Math.cos(v),y+r*Math.sin(v),.3)}}ov.add(lines(N,0xffffff,.9));
for(const[x,y]of dot){const m=new T.Mesh(new T.CircleGeometry(.0045,24),new T.MeshBasicMaterial({color:0xffffff,depthTest:false,transparent:true}));m.position.set(x,y,.3);ov.add(m)}
const sp=new T.Mesh(new T.PlaneGeometry(1.1,.07),new T.ShaderMaterial({transparent:true,depthWrite:false,depthTest:false,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;void main(){float a=u.y<.04?.8:pow(1.-u.y,2.)*.3;a*=smoothstep(0.,.12,u.x)*smoothstep(1.,.88,u.x);gl_FragColor=vec4(.2,.55,1.,a);}'}));sp.position.set(0,1.27,.3);ov.add(sp);
trace({scene,cam,overlay:ov,w:1200,h:1800,dn:{sc:.3},n:200,exp:.8,bounces:5,tiles:2});
