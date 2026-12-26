// Zivi pristan: Nevijina konoba, lopa in ulov na rivi, ljudje na obali, galebi, ribe, ki skocijo iz vode. Vse skupaj stiri izrisni klici.
import * as THREE from './three.min.js';
import {SKUPNO,MATER} from './sencilniki.js';
import {OBM} from './obmocje.js';
const PI=Math.PI,om=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mx=(a,b,t)=>a+(b-a)*t;
// popravki terena (m): [x0,z0,x1,z1, visina, mehki rob]; najprej poglobljen vhod, potem nasuta riva
export const TEREN=OBM==='sever'?[[29196,28070,29288,28262,-3.4,16],[29259,28087,29297,28150,1.15,0]]:[];
// pristani: sredisce, plovila ob rivi [x,z,smer,vrsta,barva], poti colnov, ki vedno plujejo mimo
export const PRISTAN=OBM==='sever'?{x:29262,z:28118,plov:[[29251,28095,1.57,0,1],[29251.5,28101,1.60,1,3],[29251,28107.5,1.55,0,4],[29250.5,28114,1.57,2,5],[29251.5,28121,1.60,0,2],[29251,28127.5,1.54,1,0],[29270,28156,3.14,0,5],[29278,28157,3.10,1,4],[29286,28156,3.16,0,0]],
 poti:[[2,3.0,.985,[29168,28128,29040,28060,28820,27900,28300,27560,27300,27300]],[0,1.9,.93,[29120,28210,29010,28190,28880,28240,28700,28120]],[3,2.6,.80,[28980,27960,28760,28010,28420,27900,28000,28080]],[1,5.5,.55,[29060,28150,28900,28040,28500,27700,27600,27500]]]}:null;
const S={v:SKUPNO+`in vec3 position,normal;in vec4 aT,aC;uniform mat4 projectionMatrix,viewMatrix;uniform vec3 plos;out vec3 vR,vN,vC;out vec2 vU;flat out float vM;
void main(){vec3 p=position;float w=aC.w;if(w>0.){float f=position.x*.9+position.z*.7;p.y+=w*.10*sin(cas*3.1+f)*(.5+.5*sin(cas*.7+f*.2));p.x+=w*.12*sin(cas*2.3+f*1.3);p.z+=w*.09*cos(cas*2.7+f);}
 p+=plos;vR=vec3(p.x,p.y-kam.y-dot(p.xz,p.xz)/R2,p.z);vN=normal;vC=aC.rgb;vU=aT.xy;vM=aT.z;gl_Position=projectionMatrix*viewMatrix*vec4(vR,1.);}`,
f:SKUPNO+MATER+`in vec3 vR,vN,vC;in vec2 vU;flat in float vM;uniform sampler2D napis;out vec4 o;
void main(){vec3 pa=dFdx(vR),pb=dFdy(vR);vec2 ux=dFdx(vU),uy=dFdy(vU);float r=length(vR),m=floor(vM+.5),ha=0.;vec3 n=normalize(vN),V=-vR/r;if(dot(n,V)<0.)n=-n;vec3 c=vC,si=vec3(0);
 // 1 les, 2 tlak, 3 kamen, 4 korci, 5 luc, 6 napis, 7 omet
 float l=m<.5?-1.:m<1.5?15.:m<2.5?13.:m<3.5?4.:m<4.5?0.:m>6.5?1.:-1.,z=m<1.5?1.6:m<2.5?3.2:m<3.5?3.:m<4.5?2.4:4.;
 if(l>=0.&&mF>0.){vec4 q=mat(vU*vec2(1.,-1.)/z,l,ux/z*vec2(1.,-1.),uy/z*vec2(1.,-1.));float k=mF*(1.-smoothstep(260.,700.,r));c*=mix(vec3(1),q.rgb,k);ha=q.a*.05*k;}
 if(m>4.5&&m<5.5)si=vC*(.35+4.5*noc);if(m>5.5&&m<6.5){vec4 t=texture(napis,vU);c=t.rgb;si=t.rgb*.8*noc;}
 {float x=dFdx(ha),y=dFdy(ha);if(abs(x)+abs(y)<.12&&ha!=0.)n=relief(n,vR,pa,pb,x,y,1.2*exp(-r/90.));}
 float nl=max(dot(n,sonce),0.);vec3 li=sSonce*nl*.62+mix(sAmb*.62+sSonce*.06,sAmb*1.1,n.y*.5+.5);
 // topla svetloba s terase
 vec3 q=c*li+c*vec3(1.6,.95,.45)*noc*.32+si;o=vec4(film(zrak(q,vR/r,r)),1.);}`};
const PT={v:SKUPNO+`in vec3 position;in vec4 iK,iL;uniform mat4 projectionMatrix,viewMatrix;uniform vec3 plos;out vec3 vR;out float vB;out vec3 vP;
void main(){float t=cas*iK.y+iK.w,a=t,sedi=step(iL.w,.5);// krog, visina, zamah
 vec3 s=vec3(cos(a)*iK.x+iL.x,iL.y+sin(t*2.3+iK.w)*1.6*iL.w,sin(a)*iK.x+iL.z);float h=a+(iK.y>0.?0.:3.14159);float dr=smoothstep(-.2,.5,sin(t*3.7+iK.w*5.)),f=sin(cas*(6.5+iK.z)+iK.w*9.)*mix(.25,1.,dr)*iL.w+.12*iL.w;
 vec3 p=position;float w=abs(p.x);if(sedi<.5)p.y+=(w<.45?w*f*.9:.40*f+(w-.45)*(f*.5-.35));else if(w>.12){p.x*=.16;p.z+=.12;p.y+=.02;}
 float c=cos(h),q=sin(h),b=.35*iL.w;p=vec3(p.x*cos(b)-p.y*sin(b),p.x*sin(b)+p.y*cos(b),p.z);p=vec3(p.x*c-p.z*q,p.y,p.x*q+p.z*c)*(iL.w>.5?1.25:1.);if(sedi>.5)p.y+=sin(cas*.9+iK.w*7.)*.012;
 vP=position;vec3 g=p+s+plos;vR=vec3(g.x,g.y-kam.y,g.z);vB=w;gl_Position=projectionMatrix*viewMatrix*vec4(vR,1.);}`,
f:SKUPNO+`in vec3 vR,vP;in float vB;out vec4 o;void main(){vec3 n=normalize(cross(dFdx(vR),dFdy(vR)));if(dot(n,-vR)<0.)n=-n;vec3 c=vec3(.80,.81,.82);float w=abs(vP.x);if(w>.20)c=mix(c,vec3(.36,.40,.45),smoothstep(-.02,.03,vP.y+.02));if(w>.80)c=vec3(.04);if(vP.z<-.36&&w<.05)c=vec3(.85,.50,.06);float r=length(vR);vec3 l=sSonce*(.25+.55*max(dot(n,sonce),0.))+sAmb*(.8+.3*n.y);o=vec4(film(zrak(c*l,vR/r,r)),1.);}`};
const RB={v:SKUPNO+`in vec3 position;uniform mat4 projectionMatrix,viewMatrix;uniform vec4 rA,rB;out vec3 vR;out vec3 vP;flat out float vT;
void main(){float t=rA.w,m=position.z>5.?1.:0.;vec3 p=position;vT=m;vP=p;if(m<.5){float u=t/.85,a=rB.x;if(u>1.||u<0.)p=vec3(0,-9,0);else{float y=4.*u*(1.-u)*rB.y,pi=(1.-2.*u)*1.15;vec3 q=vec3(p.x,p.y*cos(pi)+p.z*sin(pi),p.z*cos(pi)-p.y*sin(pi));q.z-=(u-.5)*rB.z;p=vec3(q.x*cos(a)-q.z*sin(a),q.y+y-.12,q.x*sin(a)+q.z*cos(a));}}
 else{float k=position.z>7.5?t-.80:t,R=.15+k*1.15;vec2 of=vec2(sin(rB.x),-cos(rB.x))*(position.z>7.5?.5:-.5)*rB.z;if(k<0.||k>2.2)p=vec3(0,-9,0);else p=vec3(position.x*R+of.x,.05,position.y*R+of.y);vP=vec3(position.xy,k);}
 vR=vec3(rA.x-kam.x,rA.y-kam.y,rA.z-kam.z)+p;gl_Position=projectionMatrix*viewMatrix*vec4(vR,1.);}`,
f:SKUPNO+`in vec3 vR,vP;flat in float vT;out vec4 o;void main(){if(vT<.5){vec3 n=normalize(cross(dFdx(vR),dFdy(vR)));if(dot(n,-vR)<0.)n=-n;vec3 c=mix(vec3(.75,.80,.84),vec3(.10,.17,.24),smoothstep(-.02,.05,vP.y));o=vec4(film(c*(sSonce*(.3+max(dot(n,sonce),0.))+sAmb)),1.);return;}
 float r=length(vP.xy),a=smoothstep(.62,.86,r)*smoothstep(1.,.90,r)*exp(-vP.z*1.5)*.55+(1.-smoothstep(.0,.5,r))*exp(-vP.z*5.)*.5;if(a<.01)discard;o=vec4(film(sObzor*.8+sSonce*.35),a);}`};
function gradnik(){const P=[],N=[],T=[],C=[],I=[];
 const kv=(a,b,c,d,m,col,w=0,uv)=>{const o=P.length/3,e=b.map((v,i)=>v-a[i]),f=d.map((v,i)=>v-a[i]);let n=[e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]];const l=Math.hypot(...n)||1;n=n.map(v=>v/l);const L=Math.hypot(...e),H=Math.hypot(...f),U=uv||[[0,0],[L,0],[L,H],[0,H]];[a,b,c,d].forEach((q,i)=>{P.push(...q);N.push(...n);T.push(...U[i],m,0);C.push(...col,Array.isArray(w)?w[i]:w)});I.push(o,o+1,o+2,o,o+2,o+3)};
 const sk=(x0,x1,y0,y1,z0,z1,m,c,w=0)=>{const q=(x,y,z)=>[x,y,z];kv(q(x0,y1,z1),q(x1,y1,z1),q(x1,y1,z0),q(x0,y1,z0),m,c,w);kv(q(x0,y0,z1),q(x1,y0,z1),q(x1,y1,z1),q(x0,y1,z1),m,c,w);kv(q(x1,y0,z0),q(x0,y0,z0),q(x0,y1,z0),q(x1,y1,z0),m,c,w);kv(q(x0,y0,z0),q(x0,y0,z1),q(x0,y1,z1),q(x0,y1,z0),m,c,w);kv(q(x1,y0,z1),q(x1,y0,z0),q(x1,y1,z0),q(x1,y1,z1),m,c,w)};
 const val=(x,z,r,y0,y1,m,c,n=8,r1=r,w=0)=>{for(let i=0;i<n;i++){const a=i/n*2*PI,b=(i+1)/n*2*PI,q=(t,R,y)=>[x+Math.sin(t)*R,y,z+Math.cos(t)*R];kv(q(a,r,y0),q(b,r,y0),q(b,r1,y1),q(a,r1,y1),m,c,w);if(r1>.02&&r1<3)kv(q(a,r1,y1),q(b,r1,y1),[x,y1,z],[x,y1,z],m,c,w)}};
 const crta=(a,b,r,m,c)=>{const d=b.map((v,i)=>v-a[i]),l=Math.hypot(...d),u=Math.abs(d[1])>l*.9?[1,0,0]:[0,1,0];let s=[d[1]*u[2]-d[2]*u[1],d[2]*u[0]-d[0]*u[2],d[0]*u[1]-d[1]*u[0]];const q=Math.hypot(...s);s=s.map(v=>v/q*r);const t=[d[1]*s[2]-d[2]*s[1],d[2]*s[0]-d[0]*s[2],d[0]*s[1]-d[1]*s[0]].map(v=>v/l),K=[[1,0],[-.5,.87],[-.5,-.87]].map(([p,o])=>s.map((v,i)=>v*p+t[i]*o));for(let i=0;i<3;i++){const g=K[i],h=K[(i+1)%3];kv(a.map((v,j)=>v+g[j]),a.map((v,j)=>v+h[j]),b.map((v,j)=>v+h[j]),b.map((v,j)=>v+g[j]),m,c)}};
 return{kv,sk,val,crta,konec(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(P),3));g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(N),3));g.setAttribute('aT',new THREE.BufferAttribute(new Float32Array(T),4));g.setAttribute('aC',new THREE.BufferAttribute(new Float32Array(C),4));g.setIndex(new THREE.BufferAttribute(new Uint16Array(I),1));g.boundingSphere=new THREE.Sphere(new THREE.Vector3(),1e6);return g}}}
// riva v Kopru; izhodisce je PRISTAN.x,z ; x vzhod, z jug, y nad morjem
const LES=[.34,.21,.11],LS2=[.46,.31,.17],BEL=[.78,.75,.68],KAM=[.52,.48,.40],MODR=[.07,.20,.36],ORA=[.85,.30,.09],RDEC=[.55,.07,.04],KOV=[.10,.11,.12],ZEL=[.05,.13,.045],Y=1.38;
function riva(G){const{sk,val,crta,kv}=G;let sm=17;const r=()=>(sm=(sm*16807)%2147483647)/2147483647;
 // plosca z robnikom in lesenim pomolom ob colnih
 sk(-3.6,35.4,-4,Y,-32,32.4,3,KAM);kv([-3.2,Y+.02,32],[35,Y+.02,32],[35,Y+.02,-31.6],[-3.2,Y+.02,-31.6],2,[.60,.55,.47]);sk(-3.9,-3.2,Y-.35,Y+.16,-32,32.4,3,[.62,.58,.50]);
 for(let z=-29;z<30;z+=5.6){val(-3.0,z,.15,Y,Y+.42,0,KOV,8,.12);val(-3.0,z,.22,Y+.42,Y+.54,0,KOV,8);}// bitve
 for(let z=-30;z<32;z+=3.8)for(const y of[.2,.8]){val(-3.75,z,.34,y,y+.01,0,[.03,.03,.035],10)}
 for(const z of[-26,-13,0,13,26])for(const s of[0])sk(-3.95,-3.6,.15,.95,z-.35,z+.35,0,[.035,.035,.04]);// gume
 // konoba "Pri Neviji": kamnito pritlicje, belo nadstropje, korci, modra polkna, vrata, tenda
 const K0=15,K1=27,Z0=-17,Z1=1;sk(K0,K1,Y,Y+3.5,Z0,Z1,3,[.66,.60,.50]);sk(K0+.05,K1-.05,Y+3.5,Y+6.7,Z0+.05,Z1-.05,7,[.86,.72,.50]);const yS=Y+6.7,sr=(K0+K1)/2;
 kv([K0-.6,yS-.1,Z1+.5],[K0-.6,yS-.1,Z0-.5],[sr,yS+2.6,Z0-.5],[sr,yS+2.6,Z1+.5],4,[.62,.26,.13]);kv([K1+.6,yS-.1,Z0-.5],[K1+.6,yS-.1,Z1+.5],[sr,yS+2.6,Z1+.5],[sr,yS+2.6,Z0-.5],4,[.62,.26,.13]);for(const z of[Z0+.05,Z1-.05])kv([K0,yS-.05,z],[K1,yS-.05,z],[sr,yS+2.6,z],[sr,yS+2.6,z],7,[.86,.72,.50]);sk(sr+1.5,sr+2.5,yS+1,yS+3.3,-12,-11,3,[.6,.52,.42]);
 for(const z of[-15,-11,-5.2,-1.4]){sk(K0-.05,K0,Y+4.2,Y+5.8,z-.5,z+.5,0,[.05,.07,.09]);for(const s of[-1,1])sk(K0-.12,K0-.03,Y+4.1,Y+5.9,z+s*.80-.28,z+s*.80+.28,1,MODR);sk(K0-.35,K0,Y+3.95,Y+4.1,z-.8,z+.8,1,LES);for(let i=0;i<4;i++)val(K0-.24,z-.55+i*.37,.13,Y+4.1,Y+4.36,0,i%2?[.62,.05,.09]:[.72,.18,.28],5,.05)}
 for(const[z,w,c]of[[-14,1.1,0],[-8,1.0,1],[-3,1.1,0]]){sk(K0-.06,K0,c?Y:Y+.9,Y+2.6,z-w,z+w,c?1:5,c?MODR:[.95,.62,.28]);if(!c)for(const x of[-w,0,w])sk(K0-.10,K0-.02,Y+.9,Y+2.6,z+x-.05,z+x+.05,1,LES)}
 for(let i=0;i<12;i++){const a=Z0+i*1.5,c=i%2?BEL:ORA;kv([K0-2.9,Y+2.55,a],[K0-2.9,Y+2.55,a+1.5],[K0,Y+3.35,a+1.5],[K0,Y+3.35,a],0,c,[.5,.5,0,0]);kv([K0-2.9,Y+2.25,a],[K0-2.9,Y+2.25,a+1.5],[K0-2.9,Y+2.55,a+1.5],[K0-2.9,Y+2.55,a],0,c,[.7,.7,.5,.5])}
 for(const z of[Z0+.1,Z0+9,Z1-.1])val(K0-2.8,z,.05,Y,Y+2.5,0,KOV,6);
 kv([K0-.14,Y+3.42,-11.4],[K0-.14,Y+3.42,-4.6],[K0-.14,Y+4.02,-4.6],[K0-.14,Y+4.02,-11.4],6,[1,1,1],0,[[0,0],[1,0],[1,1],[0,1]]);
 // terasa: mize, stoli, soncniki, girlanda z lucmi
 const MZ=[[2.4,-14.5],[2.6,-8.2],[2.4,-2],[7.6,-15.2],[7.8,-9],[7.6,-2.8]];MZ.forEach(([x,z],n)=>{val(x,z,.62,Y+.72,Y+.77,1,LS2,12);val(x,z,.05,Y,Y+.72,0,KOV,6);val(x,z,.28,Y,Y+.05,0,KOV,8);for(let i=0;i<4;i++){const a=i*PI/2+.4+n,X=x+Math.sin(a)*1.02,Z=z+Math.cos(a)*1.02;sk(X-.21,X+.21,Y+.42,Y+.47,Z-.21,Z+.21,1,n%2?MODR:LS2);for(const[u,v]of[[-.17,-.17],[.17,-.17],[-.17,.17],[.17,.17]])sk(X+u-.02,X+u+.02,Y,Y+.42,Z+v-.02,Z+v+.02,0,KOV);const bx=X+Math.sin(a)*.2,bz=Z+Math.cos(a)*.2;sk(bx-.18,bx+.18,Y+.47,Y+.92,bz-.03,bz+.03,1,n%2?MODR:LS2)}val(x+.15,z+.1,.05,Y+.77,Y+1.02,0,[.05,.12,.07],6,.02);val(x-.2,z-.1,.12,Y+.775,Y+.79,0,BEL,8);
  if(n%2===0||n===3){const c=n%4?BEL:ORA;val(x+.0,z+.0,.03,Y+.7,Y+2.75,1,LS2,6);for(let i=0;i<8;i++){const a=i/8*2*PI,b=(i+1)/8*2*PI,q=(t,R,y)=>[x+Math.sin(t)*R,y,z+Math.cos(t)*R],C=i%2?c:BEL;kv(q(a,1.65,Y+2.25),q(b,1.65,Y+2.25),[x,Y+2.85,z],[x,Y+2.85,z],0,C,[.35,.35,0,0]);kv(q(a,1.65,Y+2.05),q(b,1.65,Y+2.05),q(b,1.65,Y+2.25),q(a,1.65,Y+2.25),0,C,[.6,.6,.35,.35])}}});
 const ST=[[-1.6,-18.5],[-1.6,-7.5],[-1.6,3],[11,-18.5],[11,3]];for(const[x,z]of ST)val(x,z,.06,Y,Y+3.6,1,LES,6);
 const gir=(a,b)=>{let p=null;for(let i=0;i<=10;i++){const t=i/10,q=[mx(a[0],b[0],t),Y+3.55-Math.sin(t*PI)*.55,mx(a[1],b[1],t)];if(p)crta(p,q,.012,0,KOV);if(i%1===0&&i)sk(q[0]-.05,q[0]+.05,q[1]-.15,q[1]-.04,q[2]-.05,q[2]+.05,5,[1,.72,.32]);p=q}};gir(ST[0],ST[1]);gir(ST[1],ST[2]);gir(ST[0],ST[3]);gir(ST[2],ST[4]);gir(ST[1],[K0,-8]);
 // zastavice med lopo in konobo
 {const a=[-1.6,3],b=[-1,21],B=[ORA,BEL,MODR,[.90,.62,.12]];let p=null;for(let i=0;i<=22;i++){const t=i/22,q=[mx(a[0],b[0],t),Y+3.5-Math.sin(t*PI)*.7,mx(a[1],b[1],t)];if(p){crta(p,q,.008,0,KOV);kv(p,q,[(p[0]+q[0])/2,(p[1]+q[1])/2-.42,(p[2]+q[2])/2],[(p[0]+q[0])/2,(p[1]+q[1])/2-.42,(p[2]+q[2])/2],0,B[i%4],[0,0,1.6,1.6])}p=q}val(b[0],b[1],.06,Y,Y+3.6,1,LES,6)}
 // nonotova lopa: deske, vrata na pol odprta, vesla ob steni, resilni obroc
 const L0=6,L1=13.5,D0=17,D1=27;sk(L0,L1,Y,Y+3,D0,D1,1,[.42,.27,.15]);for(let z=D0+.5;z<D1;z+=.5)sk(L0-.02,L0,Y,Y+3,z-.015,z+.015,0,[.07,.045,.03]);{const s=(L0+L1)/2;kv([L0-.5,Y+2.9,D1+.4],[L0-.5,Y+2.9,D0-.4],[s,Y+4.5,D0-.4],[s,Y+4.5,D1+.4],4,[.58,.25,.13]);kv([L1+.5,Y+2.9,D0-.4],[L1+.5,Y+2.9,D1+.4],[s,Y+4.5,D1+.4],[s,Y+4.5,D0-.4],4,[.58,.25,.13]);for(const z of[D0,D1])kv([L0,Y+3,z],[L1,Y+3,z],[s,Y+4.5,z],[s,Y+4.5,z],1,[.42,.27,.15])}
 sk(L0-.05,L0-.01,Y,Y+2.4,20.6,23.4,0,[.025,.02,.018]);sk(L0-1.3,L0-.02,Y+.05,Y+2.35,23.4,23.48,1,MODR);sk(L0-1.2,L0-.02,Y+.05,Y+2.35,20.52,20.6,1,MODR);sk(L0-.08,L0-.03,Y+2.5,Y+2.72,21.7,22.3,5,[1,.70,.32]);
 for(const z of[24.6,24.95])crta([L0-.7,Y,z],[L0-.05,Y+2.9,z+.2],.035,1,LS2);for(let i=0;i<14;i++){const a=i/14*2*PI,b=(i+1)/14*2*PI;crta([L0-.1,Y+1.7+Math.cos(a)*.34,19+Math.sin(a)*.34],[L0-.1,Y+1.7+Math.cos(b)*.34,19+Math.sin(b)*.34],.075,0,i%4<2?ORA:BEL)}
 // ribiska oprema: zaboji z ulovom, mreze na susilih, boje, sodi, vrse, vrvi
 const zab=(x,z,y,p)=>{sk(x-.42,x+.42,y,y+.05,z-.28,z+.28,1,LS2);for(const s of[-1,1]){sk(x-.42,x+.42,y,y+.24,z+s*.28-.02,z+s*.28+.02,1,LS2);sk(x+s*.42-.02,x+s*.42+.02,y,y+.24,z-.28,z+.28,1,LS2)}if(p){sk(x-.39,x+.39,y+.05,y+.17,z-.25,z+.25,0,[.70,.76,.80]);for(let i=0;i<9;i++){const X=x-.3+i%3*.28,Z=z-.17+(i/3|0)*.17;sk(X-.13,X+.13,y+.17,y+.215,Z-.035,Z+.035,0,i%2?[.32,.42,.50]:[.55,.60,.62])}}};
 zab(-1.6,8,Y,1);zab(-1.6,8.7,Y,1);zab(-.6,8.3,Y,1);zab(-1.6,8.3,Y+.26,1);zab(1.2,9.6,Y,0);zab(1.2,9.6,Y+.25,0);zab(1.25,10.3,Y,0);
 for(const[x,z]of[[1.5,13],[1.5,17.4]])val(x,z,.06,Y,Y+2.1,1,LES,6);crta([1.5,Y+2.05,13],[1.5,Y+2.05,17.4],.05,1,LES);for(let i=0;i<11;i++){const z=13.2+i*.4,d=1.3+r()*.35;kv([1.45+r()*.1,Y+2.05-d,z],[1.45+r()*.1,Y+2.05-d,z+.4],[1.5,Y+2.05,z+.4],[1.5,Y+2.05,z],0,i%3?[.10,.24,.22]:[.13,.30,.27],[.8,.8,0,0])}for(let i=0;i<7;i++)val(1.4,13.4+i*.6,.10,Y+.55+r()*.3,Y+.75+r()*.3,0,ORA,6,.04);
 for(const[x,z,c]of[[3.4,28.4,MODR],[4.2,28.8,RDEC],[3.6,29.4,[.12,.28,.16]]]){val(x,z,.30,Y,Y+.88,0,c,12);val(x,z,.31,Y+.28,Y+.31,0,KOV,12);val(x,z,.31,Y+.58,Y+.61,0,KOV,12)}
 for(let i=0;i<5;i++)for(let k=0;k<12;k++){const a=k/12*2*PI,b=(k+1)/12*2*PI,R=.42-i*.05;crta([-1.9+Math.cos(a)*R,Y+.05+i*.055,14+Math.sin(a)*R],[-1.9+Math.cos(b)*R,Y+.05+i*.055,14+Math.sin(b)*R],.035,0,[.55,.43,.26])}
 // svetilke, klopi, lonci z oljkami, zastava
 for(const z of[-29,-3,9.5,29]){val(12.5-(z>0?14.4:0)+(z<0?-14.2:0),z+2,.06,Y,Y+4,0,KOV,8,.04);const x=12.5-(z>0?14.4:14.2);val(x,z+2,.17,Y+4,Y+4.36,5,[1,.78,.42],8,.11);val(x,z+2,.22,Y+4.36,Y+4.5,0,KOV,8,.03)}
 for(const z of[-24,10.8]){sk(-1.9,-1.45,Y+.42,Y+.48,z-.9,z+.9,1,LS2);sk(-1.4,-1.35,Y+.55,Y+.95,z-.9,z+.9,1,LS2);for(const q of[-.7,.7])sk(-1.85,-1.4,Y,Y+.42,z+q-.04,z+q+.04,0,KOV)}
 for(const[x,z]of[[13.6,3.4],[13.6,-18.4],[4.9,-19.6],[4.6,4.4],[16,4.6]]){val(x,z,.34,Y,Y+.6,0,[.58,.24,.12],10,.42);val(x,z,.05,Y+.5,Y+1.5,1,LES,5);for(let i=0;i<9;i++){const a=i*2.4,R=.45*(i%3)/2+.08,y=Y+1.35+(i*.37%1)*.75;val(x+Math.cos(a)*R,z+Math.sin(a)*R,.03,y-.22,y,0,ZEL,6,.36,.12);val(x+Math.cos(a)*R,z+Math.sin(a)*R,.36,y,y+.3,0,[.07,.17,.055],6,.04,.12)}}
 val(-1.9,30.6,.05,Y,Y+7,0,BEL,8);for(let i=0;i<6;i++)for(let k=0;k<3;k++){const y=Y+6.85-k*.42,a=-1.86+i*.36;kv([a,y-.42,30.6],[a+.36,y-.42,30.6],[a+.36,y,30.6],[a,y,30.6],0,[[.80,.80,.80],[.06,.14,.42],[.62,.05,.05]][k],[i*.45,(i+1)*.45,(i+1)*.45,i*.45])}
 // bricole v vodi: lesene pilote ob vhodu, na njih sedijo galebi
 for(const[x,z]of[[-38,-17],[-39,-10],[-18,45],[-27,49]]){for(const[u,v]of[[-.22,0],[.22,.1],[0,-.25]])val(x+u,z+v,.16,-5,1.9+u,1,[.26,.17,.10],8);val(x,z,.42,1.15,1.35,0,KOV,10)}
 // macka na soncu
 {const x=4.9,z=9.2,c=[.56,.28,.08];val(x,z,.13,Y,Y+.20,0,c,8,.10);val(x,z,.10,Y+.20,Y+.27,0,c,8,.03);val(x-.16,z+.02,.075,Y+.20,Y+.33,0,c,8,.05);for(const s of[-1,1])val(x-.17,z+s*.045,.022,Y+.31,Y+.38,0,c,4,.002);crta([x+.1,Y+.03,z+.05],[x+.32,Y+.04,z+.16],.025,0,c)}
}
const napisT=()=>{const c=document.createElement('canvas');c.width=512;c.height=64;const x=c.getContext('2d');x.fillStyle='#123a5c';x.fillRect(0,0,512,64);x.strokeStyle='#f3d9a4';x.lineWidth=4;x.strokeRect(6,6,500,52);x.fillStyle='#ffe9bd';x.font='700 40px Baloo,Nunito,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('KONOBA PRI NEVIJI',256,34);const t=new THREE.CanvasTexture(c);t.anisotropy=8;return t};
// ljudje na obali: [skupina: x,z,zasuk, [[x, tla, z, smer, stoji, videz, gib], ...]]
const LJ=OBM==='sever'?[{x:29262,z:28118,a:-PI/2,L:[
 [-4.5,1.38,-10.6,1,1,{who:4,top:0xc8443a,low:0x2c3a50,koza:0,barva:1,lasje:13,pas:1,seme:.5},'maha'],
 [10.8,1.38+.42,1.67,1,0,{who:0,top:0x3a5a78,low:0x6f6250,dolge:1,rokavi:1,kapa:1,barva:5,koza:0,lasje:0,brada:1,seme:.3},''],
 [-14.5,1.38+.42,-3.42,-1,0,{who:3,top:0xe9e2d2,low:0xb7a686,klobuk:1,barva:5,koza:0,lasje:0,brada:1,seme:.21},''],
 [-8.2,1.38+.42,-3.6,-1,0,{who:6,top:0xd8b24a,low:0x3d5476,koza:0,barva:6,lasje:14,klobuk:1,seme:.9},''],
 [15.2,1.38,-.2,1,1,{who:2,top:0xe08a2f,low:0x2b3b55,dolge:1,rokavi:1,kapa:1,koza:1,barva:0,lasje:10,brada:1,seme:.7},'mreza'],
 [-20.5,1.38,.8,1,1,{who:5,top:0xf1eee6,low:0x2d6d72,koza:1,barva:2,lasje:14,ocala:1,nahrbtnik:1,seme:.5},'']]}]:[];
export class Marina{
 constructor(svet,karta,jad){this.s=svet;this.k=karta;this.j=jad;this.ri={t:9,cak:3};this.gl=0;
  const add=(g,q,r,o={})=>{const m=svet.mat(q,{side:THREE.DoubleSide,...o});m.uniforms={...m.uniforms,plos:{value:new THREE.Vector3()},...(o.U||{})};delete m.U;const x=new THREE.Mesh(g,m);x.frustumCulled=false;x.renderOrder=r;x.visible=false;svet.scena.add(x);return x};
  // riba in dva kroga na vodi
  {const g=new THREE.BufferGeometry(),P=[],I=[];const d=[[0,.055,-.02],[0,-.055,-.02],[.028,0,-.02],[-.028,0,-.02],[0,0,-.20],[0,0,.15],[0,.075,.25],[0,-.075,.25]].map(v=>v.map(c=>c*1.6));for(const v of d)P.push(...v);I.push(4,0,2,4,2,1,4,1,3,4,3,0,5,2,0,5,1,2,5,3,1,5,0,3,5,6,7);for(const z of[7,8]){const o=P.length/3;P.push(-1,-1,z,1,-1,z,1,1,z,-1,1,z);I.push(o,o+1,o+2,o,o+2,o+3)}g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(P),3));g.setIndex(I);g.boundingSphere=new THREE.Sphere(new THREE.Vector3(),1e6);
   const m=svet.mat(RB,{transparent:true,depthWrite:false,side:THREE.DoubleSide});m.uniforms={...m.uniforms,rA:{value:new THREE.Vector4()},rB:{value:new THREE.Vector4()}};this.r=new THREE.Mesh(g,m);this.r.frustumCulled=false;this.r.renderOrder=2.5;this.r.visible=false;svet.scena.add(this.r)}
  if(!PRISTAN)return;this.add=add}
 gradi(){const G=gradnik();riva(G);const svet=this.s;this.nap=napisT();this.m=this.add(G.konec(),S,1.9);this.m.material.uniforms.napis={value:this.nap};
  // galebi: osem v zraku, trije na pilotih in dva na strehi
  const g=new THREE.InstancedBufferGeometry(),P=[0,.0,-.42,.10,.0,-.10,-.10,0,-.10,0,.09,-.08,0,-.09,-.05,0,.02,.36,.12,0,.34,-.12,0,.34,.45,.02,-.12,.42,.02,.10,.95,.0,.06,.10,.02,.12,-.45,.02,-.12,-.42,.02,.10,-.95,0,.06,-.10,.02,.12],I=[0,1,3,0,3,2,0,4,1,0,2,4,3,1,5,3,5,2,4,5,1,4,2,5,5,6,7,1,8,9,1,9,11,8,10,9,2,13,12,2,15,13,12,13,14];g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(P),3));g.setIndex(I);
  const K=[],L=[];for(let i=0;i<9;i++){const h=i*.618%1;K.push(16+h*46,(i%2?1:-1)*(.16+.10*h),h*2,i*1.7);L.push(-26+(i*7.3%30)-10,10+h*17,-12+(i*11.7%38),1)}for(const[x,y,z]of[[-38,2.0,-17],[-18,2.0,45],[-27,2.0,49],[21,10.75,-9.5],[21,10.75,-6],[-3.5,1.62,24.4]]){K.push(0,0,0,x*1.3+z);L.push(x,y,z,0)}
  g.setAttribute('iK',new THREE.InstancedBufferAttribute(new Float32Array(K),4));g.setAttribute('iL',new THREE.InstancedBufferAttribute(new Float32Array(L),4));g.instanceCount=K.length/4;g.boundingSphere=new THREE.Sphere(new THREE.Vector3(),1e6);this.pt=this.add(g,PT,1.95)}
 // blizina pristana 0..1 za zvok
 osvezi(kx,ky,kz,dt,t){if(PRISTAN){const d=Math.hypot(PRISTAN.x-kx,PRISTAN.z-kz),v=d<2600&&ky<1500;if(v&&!this.m)this.gradi();if(this.m){for(const m of[this.m,this.pt]){m.visible=m===this.m?v:v&&d<900;m.material.uniforms.plos.value.set(PRISTAN.x-kx,0,PRISTAN.z-kz)}}
   const lj=this.j.lj;if(lj?.ok){if(!this.lj)this.lj=LJ.map(q=>({q,o:lj.obala(q.L.length)}));for(const{q,o}of this.lj){const D=Math.hypot(q.x-kx,q.z-kz);o.pokazi(D<420&&ky<200,D<45,q,kx,ky,kz,t)}}}
  // riba skoci iz vode, kadar je morje mirno
  const R=this.ri,b=this.j.s;R.t+=dt;if((R.cak-=dt)<0){R.cak=4+Math.random()*8;if(this.s.hs<1.1&&b){const a=Math.random()*6.283,r=11+Math.random()*24,x=b.x+Math.sin(a)*r,z=b.z+Math.cos(a)*r;if(this.k.h(x,z)<-1.4){R.t=0;R.x=x;R.z=z;R.a=Math.random()*6.283;R.v=.45+Math.random()*.5;this.naRibo?.(r)}}}
  const u=this.r.material.uniforms,on=R.t<3.1&&ky<60;this.r.visible=on;if(on){u.rA.value.set(R.x,this.s.gladina(R.x,R.z,t)[0],R.z,R.t);u.rB.value.set(R.a,R.v,1.1,0)}}
}
