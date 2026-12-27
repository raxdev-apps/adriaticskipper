// Dez, strele in bliski. Dez: en izrisni klic, kaplje racuna graficni cip.
import * as THREE from './three.min.js';
import {SKUPNO} from './sencilniki.js';
const TO=46;
const dezS={v:SKUPNO+`in vec2 position;in vec4 iS;uniform mat4 projectionMatrix,viewMatrix;uniform vec3 dezV;uniform float dez;uniform vec2 kP;out float vA;out vec2 vU;void main(){vec3 B=vec3(34.,20.,34.),c=vec3(kP.x,kam.y,kP.y),p=iS.xyz*B+dezV*cas*(.85+.3*iS.w);p=mod(p-c,B)-B*.5;vec3 v=normalize(dezV);vec3 s=normalize(cross(v,normalize(p+1e-4)));float d=length(p),l=.55+.5*iS.w;p+=v*(position.y-.5)*l+s*position.x*max(.006,d*.0014);vU=position;vA=step(iS.w,dez*1.02)*smoothstep(.8,2.5,d)*(1.-smoothstep(12.,17.,d));gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
f:SKUPNO+`in float vA;in vec2 vU;out vec4 o;void main(){float a=vA*.46*(1.-abs(vU.y-.5)*1.7)*(1.-abs(vU.x)*.6);if(a<.01)discard;o=vec4(film(mix(sObzor,sAmb,.4)*1.5+sSonce*.05),a);}`};
const strS={v:SKUPNO+`in vec3 position;in vec4 aS;uniform mat4 projectionMatrix,viewMatrix;uniform vec4 strP;out float vX,vG;void main(){vec3 p=position+vec3(strP.x-kam.x,-kam.y,strP.y-kam.z),d=normalize(p);vec3 s=normalize(cross(d,aS.xyz));p+=s*aS.w*length(p)*.0075;vX=sign(aS.w);vG=abs(aS.w);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
f:SKUPNO+`in float vX,vG;uniform vec4 strP;out vec4 o;void main(){float x=abs(vX),a=exp(-x*x*90.),h=exp(-x*x*7.)*.42*(1.-x);o=vec4(mix(vec3(.60,.68,1.),vec3(1.),a),clamp((a+h)*strP.z,0.,1.));}`};
// kapljice na objektivu: majhne lece, v katerih je svet obrnjen na glavo; po pljusku zdrsnejo in se posusijo
const lecS={v:SKUPNO+`in vec2 position;in vec4 iS,iT;uniform float raz;out vec2 vU;out float vA;void main(){vU=position;vA=iT.x;vec2 q=position*iS.z*vec2(1.,1.+iT.y);q.y+=max(0.,position.y)*iS.z*iT.y;gl_Position=vec4(iS.xy+q*vec2(1./raz,1.)*min(raz,1.),0.,1.);if(vA<.01)gl_Position=vec4(2.,2.,2.,1.);}`,
f:SKUPNO+`in vec2 vU;in float vA;out vec4 o;void main(){float d=length(vU);if(d>1.)discard;float z=sqrt(1.-d*d),rob=smoothstep(.55,1.,d);vec3 vo=mix(vec3(.01,.10,.13),sAmb*.5,.4)*(sSonce*max(sonce.y,.12)*.4+sAmb),c=mix(sObzor*.95,mix(sZenit,sObzor,.35),smoothstep(0.,-.9,vU.y));c=mix(c,vo,smoothstep(-.12,.30,vU.y));c*=1.-.45*rob;
 c+=(sSonce*.5+sObzor*.4)*smoothstep(.30,.05,length(vU-vec2(-.34,.42)));c+=sObzor*.35*smoothstep(.80,.93,d)*smoothstep(.2,-.8,vU.y);o=vec4(film(c),vA*smoothstep(1.,.86,d)*(.30+.34*rob+.10*z));}`};
const LEC=34;
export class Leca{
 constructor(svet){this.s=svet;svet.U.raz={value:1};const g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,1,-1,1,1,-1,1]),2));g.setIndex([0,1,2,0,2,3]);this.A=new THREE.InstancedBufferAttribute(new Float32Array(LEC*4),4);this.B=new THREE.InstancedBufferAttribute(new Float32Array(LEC*4),4);g.setAttribute('iS',this.A);g.setAttribute('iT',this.B);g.instanceCount=0;g.boundingSphere=new THREE.Sphere(new THREE.Vector3(),1e6);this.g=g;
  const m=this.m=new THREE.Mesh(g,svet.mat(lecS,{transparent:true,depthTest:false,depthWrite:false}));m.frustumCulled=false;m.renderOrder=40;m.visible=false;svet.scena.add(m);this.K=[];this.dz=0}
 // n kapljic, m velikost
 pljusk(n,m=1){while(n-->0&&this.K.length<LEC){const q=Math.random();this.K.push({x:Math.random()*2-1,y:Math.random()*1.9-.85,r:(.007+.030*q*q*q)*m,t:0,T:2.2+Math.random()*3.2,v:0,c:Math.random()*1.5})}}
 pocisti(){this.K.length=0;this.m.visible=false}
 korak(dt,W,H,dez){const K=this.K;if(dez>.04&&(this.dz-=dt*dez)<0){this.dz=.10+Math.random()*.45;if(K.length<16)this.pljusk(1,.8)}
  if(!K.length){this.m.visible=false;return}this.s.U.raz.value=W/H;const A=this.A.array,B=this.B.array;for(let i=K.length;i--;){const p=K[i];p.t+=dt;if(p.t>p.T||p.y<-1.1){K[i]=K.at(-1);K.pop();continue}if(p.r>.016&&(p.c-=dt)<0){p.v=p.v>.05?0:.15+Math.random()*.5;p.c=.15+Math.random()*.9}p.y-=p.v*dt}
  K.forEach((p,i)=>{const k=i*4;A[k]=p.x;A[k+1]=p.y;A[k+2]=p.r;B[k]=Math.min(1,p.t*14)*Math.min(1,(p.T-p.t)*1.1);B[k+1]=p.v*1.4+.08});this.g.instanceCount=K.length;this.A.needsUpdate=this.B.needsUpdate=true;this.m.visible=K.length>0}
}
// luci krajev za odseve: v 128 smereh poisce prvi osvetljeni kraj; na slicico pregleda le nekaj smeri
const SM=128;
export class LuciObale{
 constructor(svet,karta){this.k=karta;this.U=svet.U;this.d=new Uint8Array(SM*4);this.R=new Float32Array(SM);this.M=new Float32Array(SM);const t=this.t=new THREE.DataTexture(this.d,SM,1);t.wrapS=THREE.RepeatWrapping;t.magFilter=t.minFilter=THREE.LinearFilter;t.needsUpdate=true;svet.U.luT={value:t};this.i=0}
 korak(x,z,n=3){if(this.U.noc.value<.3)return;const k=this.k,P=k.cP.image,D=P.data;if(!D)return;while(n-->0){const i=this.i=(this.i+1)%SM,a=((i+.5)/SM-.5)*6.2831853,S=Math.sin(a),C=-Math.cos(a);let R=0,M=0;for(let r=70;r<9000;r*=1.09){const u=Math.round((x+S*r)/100),v=Math.round((z+C*r)/100);if(u<0||v<0||u>=P.width||v>=P.height)break;const q=D[(v*P.width+u)*4+3];if(q>70){R=r;M=Math.min(1,q/190);break}}
   if(R)this.R[i]=R;this.M[i]+=(M-this.M[i])*.6;this.d[i*4]=Math.max(0,Math.min(255,Math.log(Math.max(60,this.R[i])/60)/5.01*255));this.d[i*4+1]=this.M[i]*255}this.t.needsUpdate=true}
}
export class Nevihta{
 constructor(svet,G){const KAP=G.kap;this.s=svet;const U=svet.U;Object.assign(U,{dezV:{value:new THREE.Vector3(0,-9,0)},dez:{value:0},strP:{value:new THREE.Vector4()}});
  const g=new THREE.InstancedBufferGeometry(),S=new Float32Array(KAP*4);for(let i=0;i<S.length;i++)S[i]=Math.random();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,0,1,0,1,1,-1,1]),2));g.setIndex([0,1,2,0,2,3]);g.setAttribute('iS',new THREE.InstancedBufferAttribute(S,4));g.instanceCount=KAP;
  const m=(g,q,r)=>{g.boundingSphere=new THREE.Sphere(new THREE.Vector3(),1e6);const x=new THREE.Mesh(g,svet.mat(q,{transparent:true,depthWrite:false,side:THREE.DoubleSide}));x.frustumCulled=false;x.renderOrder=r;x.visible=false;svet.scena.add(x);return x};this.d=m(g,dezS,6);
  const b=new THREE.BufferGeometry();b.setAttribute('position',new THREE.BufferAttribute(new Float32Array(TO*3*3*2),3));b.setAttribute('aS',new THREE.BufferAttribute(new Float32Array(TO*3*4*2),4));const I=[];for(let v=0;v<3;v++)for(let i=0;i<TO-1;i++){const a=(v*TO+i)*2;I.push(a,a+1,a+2,a+1,a+3,a+2)}b.setIndex(I);this.b=m(b,strS,2.9);this.cak=4;this.t=9;this.bl=0;this.r=9000}
 udari(x,z){const S=this.s,fr=(S.frS||0)>.05,a=fr?S.front[0]*Math.PI/180+(Math.random()-.5)*1.3:Math.random()*6.283,r=fr?5500+Math.random()*5000*(1.4-S.frS):1400+Math.random()*6500,P=this.b.geometry.attributes.position.array,A=this.b.geometry.attributes.aS.array;this.s.U.strP.value.set(x+Math.sin(a)*r,z-Math.cos(a)*r,1,0);this.r=r;let q=[];
  for(let v=0;v<3;v++){let X=0,Y=1500+r*.10,Z=0;const y0=Y;let vx=0,vz=0,o=0;if(v){const e=q[8+(Math.random()*22|0)];[X,Y,Z]=e;vx=(Math.random()-.5)*2.4;vz=(Math.random()-.5)*2.4}const ko=v?Y*(.25+Math.random()*.4):0,Y0=Y;
   for(let i=0;i<TO;i++){const f=i/(TO-1);if(!v)q.push([X,Y,Z]);const st=(Y0-ko)/(TO-1);const nx=v===0&&i>TO-6?-X*.3:(Math.random()-.5)*st*1.5+vx*st*.5,nz=(Math.random()-.5)*st*1.5+vz*st*.5,l=Math.hypot(nx,st,nz);for(const w of[-1,1]){const k=(v*TO+i)*2+(w>0?1:0);P[k*3]=X;P[k*3+1]=Y;P[k*3+2]=Z;A[k*4]=nx/l;A[k*4+1]=-st/l;A[k*4+2]=nz/l;A[k*4+3]=w*(v?.45*(1-f*.8):1)}X+=nx;Y-=st;Z+=nz}}
  this.b.geometry.attributes.position.needsUpdate=this.b.geometry.attributes.aS.needsUpdate=true;this.t=0;this.naUdar?.(r)}
 korak(dt,x,z,vidno){const s=this.s,U=s.U,V=s.vrV(),q=s.vt?.zd||{x:0,z:0};U.dez.value+=(V.dez*(s.jakN??1)-U.dez.value)*Math.min(1,dt*.35);U.dezV.value.set(q.x*.55,-9.5,q.z*.55);this.d.visible=vidno&&U.dez.value>.02;
  if(V.strele>0&&(this.cak-=dt)<=0){this.cak=(2.5+Math.random()*9)/V.strele;this.udari(x,z)}this.t+=dt;const t=this.t;let f=0;if(t<.65)f=Math.max(0,1-t/.09)+(t>.14?Math.max(0,1-(t-.14)/.07)*.7:0)+(t>.27?Math.max(0,1-(t-.27)/.34)*.85:0);U.strP.value.z=t<.55?Math.min(1.4,f*1.3+.25):0;this.b.visible=vidno&&t<.55;this.bl=f*Math.max(.25,1-this.r/11000);s.blisk(this.bl)}
}
