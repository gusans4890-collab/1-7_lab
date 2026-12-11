// One shared building model. Units: metres. +z = front, +x = right (seen from front).
export const YS=1.2;
export function build(){
 const L={solid:[],metal:[],glow:[],glass:[]};
 const C={conc:0xf7f7f5,conc2:0xeeeeeb,stone:0xcfcac0,ti:0xb9bcbf,ti2:0xa2a6aa,dark:0x3a3f44,inn:0xb9b4aa,slab:0xd9d6cf,green:0x75805f,ground:0xb4b5b4};
 let seed=7; const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
 const b=(l,x0,x1,y0,y1,z0,z1,c,v=0)=>L[l].push({x0,x1,y0:y0*YS,y1:y1*YS,z0,z1,c,v:v?1+(rnd()-.5)*v:1});
 // face helper: u along face, d = outward offset
 function face(B,side){const{x0,x1,z0,z1}=B;
  const [a0,a1]=(side=='f'||side=='r')?[x0,x1]:[z0,z1];
  return{a0,a1,put(l,u0,u1,y0,y1,d0,d1,c,v){
   if(side=='f')b(l,u0,u1,y0,y1,z1+d0,z1+d1,c,v);
   if(side=='r')b(l,u0,u1,y0,y1,z0-d1,z0-d0,c,v);
   if(side=='l')b(l,x0-d1,x0-d0,y0,y1,u0,u1,c,v);
   if(side=='e')b(l,x1+d0,x1+d1,y0,y1,u0,u1,c,v);}}}
 // clad an opaque wall in jointed panels
 function panels(F,u0,u1,y0,y1,pw,ph,c,l='solid',d=.0){
  const nu=Math.max(1,Math.round((u1-u0)/pw)),ny=Math.max(1,Math.round((y1-y0)/ph));
  const w=(u1-u0)/nu,h=(y1-y0)/ny,g=.05;
  for(let i=0;i<nu;i++)for(let j=0;j<ny;j++)F.put(l,u0+i*w+g,u0+(i+1)*w-g,y0+j*h+g,y0+(j+1)*h-g,d,d+.2,c,.05);}
 function wing(x0,x1,z0,z1,y0,nf,fh,solids){
  const y1=y0+nf*fh;
  b('solid',x0+7,x1-7,y0,y1,z0+7,z1-7,C.inn);
  for(let f=0;f<=nf;f++){const y=y0+f*fh;b('solid',x0+.4,x1-.4,Math.max(y0,y-.3),Math.min(y1,y+.3),z0+.4,z1-.4,C.slab);}
  b('solid',x0-.3,x1+.3,y1,y1+.8,z0-.3,z1+.3,C.conc);           // parapet/roof slab
  b('solid',x0-.3,x1+.3,y0-.5,y0+.5,z0-.3,z1+.3,C.conc);          // soffit slab
  for(const s of 'frle'){const F=face({x0,x1,z0,z1},s);const len=F.a1-F.a0,n=Math.round(len/1.5),w=len/n;
   for(let f=0;f<nf;f++){const ya=y0+f*fh,yb=ya+fh;
    const sol=(solids[s]||[])[f];                                 // [start,end] fraction that is solid
    const si=sol?Math.round(sol[0]*n):-1,se=sol?Math.round(sol[1]*n):-1;
    if(f>0)F.put('solid',F.a0-.3,F.a1+.3,ya-.55,ya+.55,0,.35,C.conc);
    for(let i=0;i<n;i++){const u0=F.a0+i*w,u1=u0+w;if(i>=si&&i<se)continue;
     F.put('glass',u0,u1,ya+.5,yb-.5,-.06,0,0x7f9aa8,.16);
     if(rnd()<.2)F.put('solid',u0+.1,u1-.1,yb-.5-(yb-ya-1)*(.2+.4*rnd()),yb-.5,-.3,-.2,0xd8d8d4); // blinds
     F.put('glow',u0+.25,u1-.25,yb-.42,yb-.34,-3.2,-3,0xfff0d8);}
    for(let i=1;i<n;i++)if(!(i>si&&i<se))F.put('metal',F.a0+i*w-.09,F.a0+i*w+.09,ya+.4,yb-.4,0,.0+(i%4?.2:.34),C.ti);
    if(sol){const ua=F.a0+si*w,ub=F.a0+se*w;F.put('solid',ua,ub,ya+.5,yb-.5,-.2,.02,C.dark);
      panels(F,ua,ub,ya+.55,yb-.55,3,4,f%2?C.conc2:C.conc,'solid',.05);}
   }
   F.put('solid',F.a0-.3,F.a0+1.3,y0,y1,-.5,.32,C.conc);F.put('solid',F.a1-1.3,F.a1+.3,y0,y1,-.5,.32,C.conc);}
 }
 // ground + plinth
 b('solid',-78,78,-1.1,0,-48,48,C.ground);
 b('solid',-74,74,0,.5,-42,42,C.stone);b('solid',-72,72,.5,1,-40,40,C.conc2);
 for(let i=0;i<4;i++){b('solid',-18,18,0,1-i*.25,40,42.6+i*.5,C.stone);}
 // low lab wings
 wing(-68,-24,-36,28,1.3,2,4.85,{f:[[0,.28],[.72,1]],r:[[.5,1],[0,.2]],l:[[0,.3],[.62,.86]]});
 wing(24,68,-36,28,1.3,2,4.85,{f:[[.72,1],[0,.28]],r:[[0,.5],[.8,1]],e:[[0,.18],[.3,.52]]});
 // mid wings, stepped back behind planted terraces
 wing(-62,-24,-33,20,12.6,2,4.4,{l:[null,[.6,.85]],r:[[.1,.4],null],f:[null,[0,.2]]});
 wing(24,62,-33,20,12.6,2,4.4,{e:[[.12,.4],null],r:[null,[.6,.9]],f:[[.8,1],null]});
 for(const s of[-1,1]){const X=(a,c)=>s<0?[-c,-a]:[a,c];
  for(const[a,c,z0,z1]of[[26,66,21.5,26.5],[63.5,66.5,-34,26]])for(let k=0;k<70;k++){
   const u=a+(c-a)*rnd(),z=z0+(z1-z0)*rnd(),[p,q]=X(u-.45,u+.45);b('solid',p,q,12,12.5+rnd()*.9,z-.4,z+.4,C.green,.35);}
  // shadow-gap storey under the cantilevered bars
  const[p,q]=X(26,56);b('solid',p,q,22.2,24.6,-28,14,C.dark);
  const[g0,g1]=X(25,57);b('metal',g0,g1,22.2,22.5,-29,15,C.ti2);
  for(let z=-26;z<=12;z+=9.5){const[c0,c1]=X(57,57.8);b('metal',c0,c1,22,24.6,z,z+.8,C.ti);}
 }
 // upper cantilevered laboratory bars (asymmetric)
 wing(-58,-24,-30,38,25,2,4.6,{f:[null,null],r:[[0,1],[.4,1]],l:[[0,.16],[0,.38]]});
 wing(24,71,-42,16,25,2,4.6,{f:[null,[.7,1]],r:[null,null],e:[[.7,1],[.5,1]]});
 b('glow',-57,-25,24.42,24.5,37.6,38.1,0x7db4ff);b('glow',25,70,24.42,24.5,-42.1,-41.6,0x7db4ff);
 b('glow',-58.1,-57.6,24.42,24.5,16,37,0x7db4ff);b('glow',70.6,71.1,24.42,24.5,-41,-34,0x7db4ff);
 // plant rooms, titanium louvres
 for(const[x0,x1,z0,z1]of[[-50,-32,-22,4],[30,56,-32,-4]]){b('solid',x0+.3,x1-.3,35,38.6,z0+.3,z1-.3,C.dark);
  for(let y=35.1;y<38.5;y+=.42)b('metal',x0,x1,y,y+.26,z0,z1,C.ti);b('metal',x0-.4,x1+.4,38.6,39,z0-.4,z1+.4,C.ti2);}
 // structural pylons carrying the great roof
 for(const s of[-1,1]){const x0=s<0?-25:19,x1=s<0?-19:25,P={x0:x0+.2,x1:x1-.2,z0:-33.8,z1:25.8};
  b('solid',P.x0+.02,P.x1-.02,0,44,P.z0+.02,P.z1-.02,0x6c6d6d);
  for(const k of'frle'){const F=face(P,k);panels(F,F.a0-.2,F.a1+.2,1,44,3,4.3,C.conc);}}
 // atrium
 const A={x0:-19,x1:19,z0:-30,z1:20};
 b('solid',-19,19,1,44,-2.2,-1.8,0xc9c5bc);                              // interior wall
 for(let y=8.5;y<42;y+=7){b('solid',-19,19,y,y+.6,-28,-9,C.slab);b('solid',-19,19,y,y+.6,1,9,C.slab);
  b('metal',-19,19,y+.6,y+1.6,9,9.1,C.ti);
  for(let x=-18;x<18;x+=2.4){b('glow',x,x+1.8,y-.2,y-.08,8.4,8.6,0xfff0d8);b('glow',x,x+1.8,y-.2,y-.08,-28,-27.8,0xfff0d8);}}
 b('solid',-13,-5,1,44,0,2,0xb8b3a9);b('solid',6,11,1,44,1,3,C.ti);    // lift cores
 for(const k of'fr'){const F=face(A,k),base=8.2;
  for(let i=0;i<19;i++){const u=-19+i*2;for(let y=base;y<44;y+=3.6)F.put('glass',u,u+2,y,Math.min(44,y+3.6),-.06,0,0x86a3b2,.14);}
  for(let i=0;i<=19;i++){F.put('metal',-19+i*2-.11,-19+i*2+.11,base,44,0,i%3==0||i==19?1.1:.45,C.ti);}
  for(let y=base;y<44;y+=3.6)F.put('metal',-19,19,y-.09,y+.09,0,.3,C.ti2);
  F.put('solid',-19,19,7.4,8.5,-5.5,.7,C.conc);                          // recess lintel
  F.put('glow',-18,18,7.28,7.36,.2,.5,0x7db4ff);
  for(let i=0;i<19;i++)F.put('glass',-19+i*2,-17+i*2,1,7.4,-5.1,-5,0x708a97,.14);
  for(let i=0;i<=19;i++)F.put('metal',-19+i*2-.07,-19+i*2+.07,1,7.4,-5,-4.8,C.ti2);
  F.put('metal',-6.4,6.4,4.2,4.5,-5,-4.4,C.ti);F.put('metal',-6.5,-6.1,1,4.5,-5,-4.4,C.ti);F.put('metal',6.1,6.5,1,4.5,-5,-4.4,C.ti);
  for(const u of[-12.5,12.5])F.put('solid',u-.5,u+.5,1,7.4,-.6,.4,C.conc);}
 // entrance canopy (front only)
 b('metal',-15,15,8.9,9.5,20,33,C.ti2);b('metal',-15.2,15.2,9.5,9.7,20,33.2,C.ti);
 // great cantilevered roof
 b('solid',-29,29,44,46.2,-38,40,C.conc);b('metal',-29.3,29.3,45.4,46.4,-38.3,40.3,C.ti);
 b('solid',-27,27,43.6,44,-36,38,C.conc2);
 // rear service core, distinguishes rear elevation
 b('solid',-24,-19.5,1,40,-37,-33,C.conc);for(let y=4;y<36;y+=4.3)b('solid',-22.4,-21.2,y,y+2.6,-37.06,-36.9,C.dark);
 return L;}
