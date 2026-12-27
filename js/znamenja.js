// Znamenitosti: vsaka je ena mreza in en izrisni klic, vidna samo v svojem dosegu. Mere so priblizki pravih stavb.
// Snovi: 0 kamniti zid, 1 loki (skoznje se vidi), 2 loki (temni), 3 korci, 4 beli lomljenec, 5 skala, 6 rusevina (nazobcan vrh), 7 svincena kupola, 8 tema (jama), 9 zelezo
import * as THREE from './three.min.js';
import {SKUPNO,MATER} from './sencilniki.js';
import {OBM} from './obmocje.js';import {RIVE} from './rive.js';
const PI=Math.PI,om=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mx=(a,b,t)=>a+(b-a)*t;
const S={v:SKUPNO+`in vec3 position,normal;in vec4 aT,aP;uniform mat4 projectionMatrix,viewMatrix;uniform vec3 plos;out vec3 vR,vN,vL;out vec2 vU;flat out float vM;flat out vec4 vP;
void main(){vec3 p=position+plos;vR=vec3(p.x,p.y-kam.y-dot(p.xz,p.xz)/R2,p.z);vN=normal;vL=position;vU=aT.xy;vM=aT.z;vP=aP;gl_Position=projectionMatrix*viewMatrix*vec4(vR,1.);}`,
f:SKUPNO+MATER+`in vec3 vR,vN,vL;in vec2 vU;flat in float vM;flat in vec4 vP;out vec4 o;
float hh(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.547);}
void main(){vec3 pa=dFdx(vR),pb=dFdy(vR);vec2 ux=dFdx(vU),uy=dFdy(vU);float r=length(vR),m=floor(vM+.5),mw=mF*(1.-smoothstep(500.,1300.,r)),ha=0.,lok=0.;vec3 n=normalize(vN),V=-vR/r;if(dot(n,V)<0.)n=-n;
 float t=texture(sum,vU/9.).r,t2=texture(sum,vU/41.).g;vec3 c;
 if(m>.5&&m<2.5||m>5.5&&m<6.5){float P=max(vP.x,.1),w=vP.y*.5,x=(fract(vU.x/P)-.5)*P,y=vU.y;if(vP.y>0.){float d=max(abs(x)-w,max(vP.z-y,y-(vP.w-w)));d=min(d,max(length(vec2(x,y-(vP.w-w)))-w,vP.w-w-y));if(vP.w<0.)d=max(abs(x)-w,max(vP.z-y,y+vP.w));float e=max(fwidth(y),.01);lok=smoothstep(e,-e,d);}
  if(m>5.5&&vU.y>vN.y*0.+position_h())discard;}
 if(lok>.5&&m<1.5&&m>.5||lok>.5&&m>5.5)discard;
 float l=m<2.5||m>5.5&&m<6.5?4.:m<3.5?0.:m<4.5?3.:5.,z=m<2.5?3.6:m<3.5?2.6:m<4.5?4.6:6.;vec3 mm=vec3(1);if(m<6.5&&mw>.02){vec4 q=mat(vU*vec2(1.,-1.)/z,l,ux/z*vec2(1.,-1.),uy/z*vec2(1.,-1.));mm=mix(vec3(1),q.rgb,mw);ha=q.a*.09;}
 if(m>9.5)c=vP.rgb*(.86+.28*t);else if(m<2.5)c=vec3(.50,.455,.36)*(.80+.34*t)*(.90+.2*t2);else if(m<3.5)c=vec3(.31,.115,.055)*(.8+.4*t);else if(m<4.5){c=vec3(.74,.72,.66)*(.82+.26*t);float f=abs(fract(vU.y/1.9)-.5)*2.;c*=1.-.16*smoothstep(.90,1.,f);}
 else if(m<5.5)c=vec3(.37,.345,.30)*(.55+.85*t);else if(m<6.5)c=vec3(.47,.42,.33)*(.75+.45*t);else if(m<7.5)c=vec3(.36,.42,.42)*(.85+.25*t);else if(m<8.5)c=vec3(.010,.016,.020);else c=vec3(.30,.09,.04);
 c*=mm;c=mix(c,vec3(.03,.032,.038),lok*.93);
 {float x=dFdx(ha),y=dFdy(ha);if(mw>.02&&abs(x)+abs(y)<.12&&lok<.1)n=relief(n,vR,pa,pb,x,y,1.3*mw*exp(-r/300.));}
 float nl=max(dot(n,sonce),0.),ao=mix(.72,1.,smoothstep(0.,7.,vU.y));vec3 li=sSonce*nl*.44+mix(sAmb*.55+sSonce*.05,sAmb*1.05,n.y*.5+.5)*ao;
 // ponoci so znamenitosti osvetljene od spodaj
 vec3 q=c*li+(m<4.5||m>5.5&&m<7.5||m>9.5?c*vec3(1.5,.95,.48)*noc*(.10+.50*exp(-max(vU.y,0.)/16.))*(1.-lok*.5):vec3(0));
 o=vec4(film(zrak(q,vR/r,r)),1.);}`.replace("  if(m>5.5&&vU.y>vN.y*0.+position_h())discard;}","  if(m>5.5){float g=texture(sum,vec2(vU.x/67.,.37)).g,k=texture(sum,vec2(vU.x/13.,.81)).r;if(vU.y>vP.w*1.05+4.+abs(vP.x)*.0+(g-.45)*13.+(k-.5)*3.5)discard;}}")};
// --- gradnik: x desno, y gor, z proti opazovalcu; u,v v metrih
function gradnik(){const P=[],N=[],T=[],A=[],I=[];let M=[1,0,0,0];// zasuk in premik
 const q=(x,y,z)=>[M[0]*x-M[1]*z+M[2],y,M[1]*x+M[0]*z+M[3]];
 const kv=(a,b,c,d,m,u0=0,u1,v0,v1,p=[0,0,0,0])=>{const o=P.length/3,A0=q(...a),B=q(...b),C=q(...c),D=q(...d),e=[B[0]-A0[0],B[1]-A0[1],B[2]-A0[2]],f=[D[0]-A0[0],D[1]-A0[1],D[2]-A0[2]];let n=[e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]];const l=Math.hypot(...n)||1;n=n.map(v=>v/l);u1??=u0+Math.hypot(...e);v0??=0;v1??=v0+Math.hypot(...f);for(const[k,u,v]of[[A0,u0,v0],[B,u1,v0],[C,u1,v1],[D,u0,v1]]){P.push(...k);N.push(...n);T.push(u,v,m,0);A.push(...(p||[0,0,0,0]))}I.push(o,o+1,o+2,o,o+2,o+3)};
 const G={kv,lega(x,z,a){M=[Math.cos(a),Math.sin(a),x,z]},
  // zid od a do b z debelino; v tece od tal zidu, p = loki [korak, sirina, dno, vrh]
  zid(ax,az,bx,bz,y0,y1,d,m,p,u=0){const L=Math.hypot(bx-ax,bz-az),nx=(bz-az)/L*d/2,nz=-(bx-ax)/L*d/2;kv([ax-nx,y0,az-nz],[bx-nx,y0,bz-nz],[bx-nx,y1,bz-nz],[ax-nx,y1,az-nz],m,u,u+L,0,y1-y0,p);kv([ax+nx,y0,az+nz],[bx+nx,y0,bz+nz],[bx+nx,y1,bz+nz],[ax+nx,y1,az+nz],m,u,u+L,0,y1-y0,p);if(m!==6&&m!==1)kv([ax-nx,y1,az-nz],[bx-nx,y1,bz-nz],[bx+nx,y1,bz+nz],[ax+nx,y1,az+nz],0);return u+L},
  sk(x0,x1,y0,y1,z0,z1,m,p,vr=m){kv([x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],m,0,x1-x0,0,y1-y0,p);kv([x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],m,0,x1-x0,0,y1-y0,p);kv([x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],m,0,z1-z0,0,y1-y0,p);kv([x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],m,0,z1-z0,0,y1-y0,p);kv([x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0],vr===1||vr===2||vr===6?0:vr)},
  // obok: krozni ali elipticni plasc
  ob(x,z,ra,rb,y0,y1,n,m,p,ra1=ra,rb1=rb,f0=0,f1=2*PI){let u=0;for(let i=0;i<n;i++){const a=f0+(f1-f0)*i/n,b=f0+(f1-f0)*(i+1)/n,A=[x+ra*Math.cos(a),y0,z+rb*Math.sin(a)],B=[x+ra*Math.cos(b),y0,z+rb*Math.sin(b)],L=Math.hypot(B[0]-A[0],B[2]-A[2]);kv(A,B,[x+ra1*Math.cos(b),y1,z+rb1*Math.sin(b)],[x+ra1*Math.cos(a),y1,z+rb1*Math.sin(a)],m,u,u+L,0,y1-y0,p);u+=L}},
  streha(x0,x1,z0,z1,y,h,m=3){const c=(z0+z1)/2;kv([x0,y,z1],[x1,y,z1],[x1,y+h,c],[x0,y+h,c],m);kv([x1,y,z0],[x0,y,z0],[x0,y+h,c],[x1,y+h,c],m);for(const x of[x0,x1]){const X=x===x0?x0+.4:x1-.4;kv([X,y,z0],[X,y,z1],[X,y+h,c],[X,y+h,c],0)}},
  pir(x,z,s,y,h,m=3){for(let i=0;i<4;i++){const a=PI/4+i*PI/2,b=a+PI/2,r=s*Math.SQRT2/2;kv([x+r*Math.cos(a),y,z+r*Math.sin(a)],[x+r*Math.cos(b),y,z+r*Math.sin(b)],[x,y+h,z],[x,y+h,z],m,0,s,0,h)}},
  // zvonik: podstavek, nadstropja z dvojnimi lini, koničasta streha
  zvonik(x,z,s,y0,H,{nad=1,kon=.22,m=3,lin=5}={}){const k=H*(1-kon),hn=lin*1.45,yb=k-nad*hn;G.sk(x-s/2,x+s/2,y0-8,y0+yb,z-s/2,z+s/2,0);for(let i=0;i<nad;i++){const w=s/2-.12*(i+1);G.sk(x-w,x+w,y0+yb+i*hn,y0+yb+(i+1)*hn,z-w,z+w,2,[2*w/2.001,2*w*.30,hn*.16,hn*.86]);G.sk(x-s/2-.25,x+s/2+.25,y0+yb+i*hn-.35,y0+yb+i*hn+.2,z-s/2-.25,z+s/2+.25,0)}G.sk(x-s/2-.4,x+s/2+.4,y0+k-.4,y0+k+.5,z-s/2-.4,z+s/2+.4,0);G.pir(x,z,s*.92,y0+k+.5,H*kon,m)},
  konec(){const g=new THREE.BufferGeometry();for(const[n,a,k]of[['position',P,3],['normal',N,3],['aT',T,4],['aP',A,4]])g.setAttribute(n,new THREE.BufferAttribute(new Float32Array(a),k));g.setIndex(I);return g}};return G}
// --- modeli; h(x,z) = visina tal glede na izhodisce modela (m), zasuk je ze uporabljen
const MOD={
 // Pulj: elipsa 132 x 105 m, dve vrsti lokov in vrsta oken, stirje stolpi
 arena(G,h){const a=66.2,b=52.6,O=Array.from({length:24},(_,i)=>h(Math.cos(i/24*2*PI)*a,Math.sin(i/24*2*PI)*b)),y=Math.min(...O),v=Math.max(...O)-y;const n=72;for(const[d,k]of[[0,1],[1.9,1]]){const A=a-d,B=b-d;G.ob(0,0,A,B,y-3,y+v*.6+1,n,0);const c=y+v*.6+1;G.ob(0,0,A,B,c,c+8.8,n,1,[5.2*(A/a),3.5,.2,7.3]);G.ob(0,0,A,B,c+8.8,c+17.8,n,1,[5.2*(A/a),3.4,1.2,7.6]);G.ob(0,0,A,B,c+17.8,c+24.6,n,1,[5.2*(A/a),1.7,2.0,-4.9])}
  const c=y+v*.6+1;for(const[Y,e]of[[c+8.8,.5],[c+17.8,.6],[c+24.6,.4]]){G.ob(0,0,a+e,b+e,Y-.45,Y+.15,n,0);G.ob(0,0,a+e,b+e,Y+.15,Y+.16,n,0,0,a-1.9,b-1.9)}for(const f of[.72,PI-.72,PI+.72,-.72]){const x=Math.cos(f)*(a+1.2),z=Math.sin(f)*(b+1.2);G.sk(x-3.4,x+3.4,y-3,c+25.5,z-3.4,z+3.4,2,[3.4,1.5,6,22])}
  // sedezi in pesek
  G.ob(0,0,34,21,y+.8,y+9,48,4,0,56,43,0.2,PI-.2);G.ob(0,0,.5,.4,y+.7,y+.72,40,5,0,34,21)},
 // Split: juzno procelje 181 m ob rivi, stranski zidovi 215 m, stolpi, mavzolej in zvonik
 palaca(G,h){const w=90.5,z1=0,z0=-215,y=Math.max(1.6,h(0,-6)),H=19.5;
  G.sk(-w,w,y-5,y+7.2,-2.2,0,0);G.kv([-w,y+7.2,0],[w,y+7.2,0],[w,y+H,0],[-w,y+H,0],2,0,2*w,0,H-7.2,[4.3,2.2,1.6,7.4]);G.kv([w,y+7.2,-2.2],[-w,y+7.2,-2.2],[-w,y+H,-2.2],[w,y+H,-2.2],0);G.kv([-w,y+H,0],[w,y+H,0],[w,y+H,-2.2],[-w,y+H,-2.2],0);
  for(let i=0;i<=42;i++){const x=-w+i*2*w/42;G.sk(x-.38,x+.38,y+7.4,y+15.6,0,.55,0)}G.sk(-w,w,y+6.9,y+7.5,0,.8,0);G.sk(-w,w,y+15.6,y+16.4,0,.8,0);G.sk(-w,w,y+H-.4,y+H+.3,-2.4,.5,0);for(const x of[-46,0,46])G.sk(x-5.6,x+5.6,y+7.5,y+H+1.6,-1,.75,2,[11.2,6.2,.4,10.6]);G.sk(-2,2,y-2,y+3.6,-.3,.12,8);
  for(const s of[-1,1]){let u=0;for(let i=0;i<8;i++){const a=z1-i*(215/8),b=a-215/8,g=h(s*w,(a+b)/2);G.zid(s*w,a,s*w,b,Math.min(y,g)-4,Math.max(y+H-3,g+13),2.1,6,[7.2,2.3,11,15.5],u);u+=27}G.sk(s*w-6*(s>0),s*w+6*(s<0),y-5,y+24.5,-12,1.2,2,[6,1.7,14,19]);const g=h(s*w,z0);G.sk(s*w-5.5,s*w+5.5,g-4,g+22,z0-5.5,z0+5.5,2,[5.5,1.6,12,17]);G.sk(s*w-4,s*w+4,g-4,g+18,-112,-104,2,[4,1.4,9,13])}
  for(let i=0;i<6;i++){const a=-w+i*2*w/6,g=h(a+15,z0);G.zid(a,z0,a+2*w/6,z0,g-4,g+15,2.1,2,[7.2,2.3,9,13.4],i*30)}
  // mavzolej (stolnica) in zvonik svetega Duje
  const g=h(22,-80);G.ob(22,-80,13.2,13.2,g-3,g+15.5,8,0);G.ob(22,-80,14,14,g+15.5,g+16.1,8,0);G.ob(22,-80,14,14,g+16.1,g+22.5,8,3,0,.2,.2);G.zvonik(1,-81,9.4,g,59,{nad:5,kon:.17,lin:5.0});
  // peristil
  for(const x of[-7,-19])for(let k=0;k<1;k++){G.kv([x,g-2,-58],[x,g-2,-84],[x,g+9.5,-84],[x,g+9.5,-58],1,0,26,0,11.5,[4.3,3.1,2,10]);}},
 // Polace: rusevina rimske palace, dva osmerokotna stolpa ob vodi
 polace(G,h){const y=Math.max(.8,h(0,-8)),p=[5.4,2.0,8.2,13.2];for(const s of[-1,1]){G.ob(s*15,-3,5.6,5.6,y-4,y+19.5,8,2,[4.3,1.5,7,11.5]);G.ob(s*15,-3,5.9,5.9,y+12.6,y+13.1,8,0);G.zid(s*15,-8,s*15,-44,Math.min(y,h(s*15,-40))-3,Math.max(y+17,h(s*15,-40)+13),1.6,6,[6.2,2.0,6,10.6],s*9+20)}
  G.zid(-9.6,-3,9.6,-3,y-4,y+17.5,1.7,6,[6.4,3.0,3.6,9.5],0);G.zid(-15,-44,15,-44,h(0,-44)-3,h(0,-44)+15,1.7,6,[7.5,2.6,4,9],50);G.zid(-15,-25,15,-25,h(0,-25)-3,h(0,-25)+12,1.4,6,[10,4,2.6,8],90);for(let i=0;i<9;i++){const x=-24+i*6.3,z=4+(i*37%7),g=h(x,z);if(g>.2)G.sk(x-.9,x+.8,g-.6,g+.7+(i%3)*.3,z-.6,z+.7,0)}},
 // Pucisca: kamnolom v terasah, bloki in zerjav
 kamnolom(G,h){const T=[];for(let i=0;i<7;i++){const z=-i*13,y=Math.max(h(0,z),h(-40,z)*.5+h(40,z)*.5);T.push(y)}let Y=Math.max(2.4,T[0]);G.sk(-64,58,Y-14,Y,-2,26,4);for(let i=0;i<6;i++){const w=60-i*5,z=-2-i*13,H=7.4,s=i%2?5:-4;G.sk(-w+s,w+s,Y-14,Y+H,z-34,z,4);for(let k=0;k<3;k++){const x=-w+14+((i*31+k*47)%Math.round(2*w-30));G.sk(x,x+7+k*2,Y,Y+3.4+(k&1)*2,z,z+4.4,4)}Y+=H;if(Y>Math.max(...T)+16&&i>2)break}
  const y=Math.max(2.4,T[0]);for(let i=0;i<30;i++){const x=-56+(i*37%104),z=5+(i*23%17),a=1.2+(i*7%5)*.18,b=1.0+(i*5%4)*.2;G.sk(x-a,x+a,y,y+1.7+(i%3)*.35,z-b,z+b,4);if(i%4===0)G.sk(x-a*.9,x+a*.8,y+1.75+(i%3)*.35,y+3.3+(i%3)*.35,z-b*.9,z+b,4)}
  // zerjav
  G.sk(-22.5,-21.5,y,y+17,9.5,10.5,9);G.kv([-22,y+16.4,10.3],[4,y+20,10.3],[4,y+20.6,10.3],[-22,y+17.4,10.3],9);G.kv([-22,y+16.4,9.7],[4,y+20,9.7],[4,y+20.6,9.7],[-22,y+17.4,9.7],9);G.sk(1.9,2.1,y+6,y+20,9.9,10.1,9);G.sk(.8,3.2,y+4.2,y+6,9,11,4)},
 // Odisejeva jama: skalnat previs z odprtino do gladine
 jama(G,h){const nx=60,sum=(a,b)=>Math.sin(a*2.1+b*1.3)*.55+Math.sin(a*4.7-b*2.9)*.28+Math.sin(a*9.1+b*5.3)*.17,X=i=>(i/nx-.5)*124,gr=[];
  // vsak stolpec: od dna morja navpicno do roba, potem nazaj v pobocje
  for(let i=0;i<=nx;i++){const x=X(i),u=x/11,e=Math.pow(Math.cos(om(Math.abs(x)/62)*PI/2),1.35),t=Math.max(h(x,-22),h(x,-12)),H=Math.max(1.2,mx(h(x,-6)+.4,Math.max(t+.8,13.5+3*sum(u,1)),e)),c=[];for(let k=0;k<=12;k++){const v=k/12,b=1.5*sum(u*1.5,v*4+2)+1.1*sum(u*3.1+4,v*7);c.push([x+.5*sum(v*5,u),-6+v*(H+6),mx(-30,3.5,Math.sqrt(e))+b*e-v*v*2.2])}for(let k=1;k<=5;k++){const v=k/5,z=mx(c[12][2],-34,v);c.push([x,mx(H+1.2*sum(u*2,v*3)*Math.sin(v*PI),h(x,-34)-1.5,v*v*(3-2*v)),z])}gr.push(c)}
  const od=(x,y)=>Math.abs(x+1)<12.5*Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,y)/11.5,2)));for(let i=0;i<nx;i++)for(let k=0;k<17;k++){const a=gr[i][k],b=gr[i+1][k],c=gr[i+1][k+1],d=gr[i][k+1];if(k<12&&od((a[0]+c[0])/2,(a[1]+c[1])/2))continue;G.kv(a,b,c,d,5,a[0],b[0],k<12?a[1]:-a[2],k<12?d[1]:-d[2])}
  // notranjost: temen obok, voda sega vanj
  const n=16;for(let i=0;i<n;i++){const f=PI*i/n,g=PI*(i+1)/n,A=k=>[-1+Math.cos(k)*15,Math.max(-5,Math.sin(k)*14),1.5],B=k=>[-1+Math.cos(k)*8,Math.max(-5,Math.sin(k)*7),-26];G.kv(A(f),A(g),B(g),B(f),8,0,3,0,26)}G.kv([-12,-5,-25],[10,-5,-25],[10,10,-25],[-12,10,-25],8)},
 // Trst: mestna hisa na Trgu enotnosti, stolp z uro, vrste oken in streha s kupolama
 municipio(G,h){const y=Math.max(h(0,6),h(0,12));G.sk(-46,46,y-6,y+7,-8,8,2,[5.4,3.1,.4+6,5.8+6]);G.sk(-46,46,y+7,y+13,-8,8,2,[5.4,2.0,1.2,4.9]);G.sk(-46,46,y+13,y+19,-8,8,2,[5.4,1.8,1.2,4.6]);for(const q of[7,13,19])G.sk(-46.5,46.5,y+q-.3,y+q+.3,-8.5,8.5,4);G.kv([-45.5,y+19.3,8],[45.5,y+19.3,8],[43,y+24.5,2],[-43,y+24.5,2],7);G.kv([45.5,y+19.3,-8],[-45.5,y+19.3,-8],[-43,y+24.5,-2],[43,y+24.5,-2],7);
  for(const s of[-1,1]){G.sk(s*40-6,s*40+6,y+19,y+24.5,-7,8.6,2,[4,1.7,1.2,4.4]);G.pir(s*40,.8,13,y+24.5,9,7)}G.sk(-6.5,6.5,y-6,y+27,-5,9.4,2,[4.3,2.0,15,19.4]);G.sk(-4.2,4.2,y+27,y+36,-3,6.4,2,[4.2,2.2,1.5,6.8]);G.sk(-4.8,4.8,y+36,y+36.7,-3.6,7,4);G.pir(0,1.7,8.4,y+36.7,8,7);G.sk(-.2,.2,y+44,y+48,1.5,1.9,9);
  const k=(z,r,c)=>{for(let i=0;i<20;i++){const a=i/20*2*PI,b=(i+1)/20*2*PI;G.kv([0,y+23,z],[Math.cos(a)*r,y+23+Math.sin(a)*r,z],[Math.cos(b)*r,y+23+Math.sin(b)*r,z],[0,y+23,z],10,0,1,0,1,c)}};k(9.5,2.3,[.10,.09,.08,0]);k(9.56,2.0,[.95,.93,.86,0]);G.sk(-.09,.09,y+22.9,y+24.6,9.58,9.62,10,[.05,.05,.05,0]);G.sk(0,1.2,y+22.92,y+23.08,9.58,9.62,10,[.05,.05,.05,0])},
 // Rovinj: rdeci mestni stolp z uro ob rivi
 uraR(G,h){const y=Math.max(h(0,0),h(0,5)),R=[.50,.085,.045,0],B=[.86,.83,.75,0];G.sk(-4,4,y-5,y+15.5,-4,4,10,R);for(const q of[5,10,15.5])G.sk(-4.25,4.25,y+q-.2,y+q+.25,-4.25,4.25,10,B);for(const s of[-1,1])G.sk(s*3.85-.25,s*3.85+.25,y,y+15.5,-4.1,4.1,10,B);for(const q of[1,6.4])G.sk(-1,1,y+q,y+q+2.6,4,4.08,8);for(let i=0;i<18;i++){const a=i/18*2*PI,b=(i+1)/18*2*PI;G.kv([0,y+12.7,4.12],[Math.cos(a)*1.5,y+12.7+Math.sin(a)*1.5,4.12],[Math.cos(b)*1.5,y+12.7+Math.sin(b)*1.5,4.12],[0,y+12.7,4.12],10,0,1,0,1,B)}G.sk(-.06,.06,y+12.7,y+13.9,4.14,4.17,8);G.sk(0,.8,y+12.64,y+12.76,4.14,4.17,8);G.pir(0,0,8.8,y+15.7,2.6,3);G.sk(-1.1,1.1,y+17.4,y+20.2,-1.1,1.1,2,[2.2,1.2,.5,2.3]);G.pir(0,0,2.6,y+20.2,1.6,3)},
 // Piran: rdeca hisa Benecanka in Tartinijev kip na trgu
 benecanka(G,h,o){const y=h(0,5),R=[.52,.10,.055,0],B=[.86,.82,.73,0];G.sk(-5.5,5.5,y-4,y+12,-5,5,10,R);for(const q of[4,8,12])G.sk(-5.7,5.7,y+q-.15,y+q+.2,-5.2,5.2,10,B);for(const q of[4.7,8.7])for(const x of[-3.2,0,3.2]){G.sk(x-.85,x+.85,y+q-.2,y+q+2.7,5,5.10,10,B);G.sk(x-.55,x+.55,y+q,y+q+2.4,5.1,5.14,8)}G.sk(-4.9,-1.4,y+4.05,y+5,5,6,10,B);G.sk(-1.1,1.1,y,y+2.8,5,5.1,8);G.streha(-5.8,5.8,-5.4,5.4,y+12.1,2.8);
  const g=h(o.kx,o.kz);G.ob(o.kx,o.kz,16,12,g-.1,g+.12,40,4,0,.1,.1);G.sk(o.kx-1.5,o.kx+1.5,g,g+.5,o.kz-1.5,o.kz+1.5,4);G.sk(o.kx-.8,o.kx+.8,g+.5,g+3.2,o.kz-.8,o.kz+.8,4);const K=[.12,.20,.16,0];G.ob(o.kx,o.kz,.42,.34,g+3.2,g+4.6,8,10,K,.36,.30);G.ob(o.kx,o.kz,.40,.32,g+4.6,g+5.5,8,10,K,.26,.22);G.ob(o.kx,o.kz,.19,.19,g+5.5,g+5.95,8,10,K,.14,.14);G.kv([o.kx+.3,g+5.2,o.kz],[o.kx+.3,g+5.05,o.kz],[o.kx+1.0,g+4.5,o.kz+.4],[o.kx+1.0,g+4.65,o.kz+.4],10,0,1,0,1,K)},
 // Pulj: ladjedelnica Uljanik, vrsta barvnih zerjavov, ki zvecer zarijo
 uljanik(G,h){const C=[[.75,.50,.04,0],[.08,.22,.50,0],[.62,.09,.05,0],[.75,.50,.04,0],[.10,.38,.22,0],[.62,.09,.05,0]];C.forEach((c,i)=>{const x=-125+i*50,y=1.5,b=i%2?1:.86,H=30*b,s=i%3?1:-1;for(const u of[-5,5])for(const v of[-5,5])G.sk(x+u-.55,x+u+.55,y-4,y+16*b,v-.55,v+.55,10,c);for(const v of[-5,5])G.sk(x-5.5,x+5.5,y+9*b,y+10*b,v-.4,v+.4,10,c);G.sk(x-6,x+6,y+16*b,y+18*b,-6,6,10,c);G.sk(x-2.6,x+2.6,y+18*b,y+H,-2.6,2.6,10,c);G.sk(x-3.4,x+3.4,y+H,y+H+5,-3.6,3.6,10,[.80,.80,.76,0]);G.sk(x-3.42,x+3.42,y+H+2,y+H+3.8,2,3.7,8);
   const T=[x+s*30,y+H+27*b,9],A=[x,y+H+3,1.5];for(const d of[-1.1,1.1])for(const e of[0,2.2])G.kv([A[0],A[1]+e,A[2]+d],[T[0],T[1]+e*.3,T[2]+d*.4],[T[0],T[1]+e*.3+.7,T[2]+d*.4],[A[0],A[1]+e+.8,A[2]+d],10,0,1,0,1,c);for(let k=0;k<9;k++){const a=k/9,q=(k+1)/9;G.kv([mx(A[0],T[0],a),mx(A[1],T[1],a),mx(A[2],T[2],a)],[mx(A[0],T[0],q),mx(A[1]+2.6,T[1]+.8,q),mx(A[2],T[2],q)],[mx(A[0],T[0],q),mx(A[1]+2.6,T[1]+.8,q)+.4,mx(A[2],T[2],q)],[mx(A[0],T[0],a),mx(A[1],T[1],a)+.4,mx(A[2],T[2],a)],10,0,1,0,1,c)}
   G.sk(T[0]-.08,T[0]+.08,y+14,T[1],T[2]-.08,T[2]+.08,8);G.sk(T[0]-.7,T[0]+.7,y+12.4,y+14,T[2]-.5,T[2]+.5,10,c);G.sk(x-s*9-2,x-s*9+2,y+H+.5,y+H+4,-2,2,10,[.3,.3,.3,0])});for(const[x,w,H]of[[-90,60,22],[10,74,26],[96,46,20]]){G.sk(x-w/2,x+w/2,-3,H,-52,-18,10,[.55,.60,.62,0]);G.streha(x-w/2,x+w/2,-52,-18,H,5,10)}},
 // Komiza: Kastel ob koncu rive, kvadraten stolp z urnim stolpicem
 kastel(G,h){const y=Math.max(.8,h(0,0));G.sk(-6.2,6.2,y-5,y+12.5,-7.5,7.5,0);G.sk(-6.4,6.4,y+12.4,y+12.9,-7.7,7.7,4);for(let i=0;i<5;i++)for(const s of[-1,1]){G.sk(-6.2+i*2.7,-4.8+i*2.7,y+12.9,y+14,s*7.3-.35,s*7.3+.35,0);G.sk(s*6-.35,s*6+.35,y+12.9,y+14,-7.5+i*3.3,-5.9+i*3.3,0)}for(const[u,v]of[[-3,3],[3,3],[-3,8],[3,8]])G.sk(u-.5,u+.5,y+v,y+v+1.5,7.5,7.58,8);G.sk(-.9,.9,y,y+2.8,7.5,7.58,8);
  G.sk(-2,2,y+12.9,y+17.5,3.4,5.6,4);G.streha(-2.3,2.3,3,6,y+17.5,1.4);for(let i=0;i<16;i++){const a=i/16*2*PI,b=(i+1)/16*2*PI;G.kv([0,y+15.4,5.7],[Math.cos(a)*1.1,y+15.4+Math.sin(a)*1.1,5.7],[Math.cos(b)*1.1,y+15.4+Math.sin(b)*1.1,5.7],[0,y+15.4,5.7],10,0,1,0,1,[.93,.91,.84,0])}G.sk(-.05,.05,y+15.4,y+16.3,5.72,5.76,8);G.sk(0,.6,y+15.35,y+15.45,5.72,5.76,8)},
 // Trogir: trdnjava Kamerlengo, stirje vogali in mogocen mnogokotni stolp
 kamerlengo(G,h){const y=Math.max(1,h(0,0)),w=30,d=22,Z=(a,b,c,e,H=11)=>{G.zid(a,b,c,e,y-5,y+H,2,0);let u=0;G.zid(a,b,c,e,y+H,y+H+1.6,1.6,1,[2.6,1.0,.4,-1.7],u)};Z(-w,d,w,d);Z(w,d,w,-d);Z(w,-d,-w,-d);Z(-w,-d,-w,d);for(const[x,z]of[[w,d],[w,-d],[-w,-d]]){G.sk(x-4,x+4,y-5,y+14,z-4,z+4,0);G.sk(x-4.2,x+4.2,y+14,y+15.6,z-4.2,z+4.2,1,[2.6,1.0,.4,-1.7])}G.ob(-w,d,8.4,8.4,y-5,y+20,10,0,0,7.8,7.8);G.ob(-w,d,8.6,8.6,y+19.6,y+21,10,0);G.ob(-w,d,8.6,8.6,y+21,y+23,10,1,[2.6,1.0,.4,-2.1]);G.ob(-w,d,8.5,8.5,y+21,y+21.1,10,0,0,.1,.1)},
 // Hvar: Arsenal z ogromnim obokom in teraso
 arsenal(G,h){const y=Math.max(1,h(0,10));G.sk(-8.5,8.5,y-5,y+9.5,-14,14,0);for(let i=0;i<14;i++){const a=PI*i/14,b=PI*(i+1)/14,r=5.0,c=(t)=>[Math.cos(t)*r,y+3.4+Math.sin(t)*r*.92,14.1];G.kv([c(a)[0],y-.5,14.1],c(a),c(b),[c(b)[0],y-.5,14.1],8);const e=t=>[Math.cos(t)*5.7,y+3.4+Math.sin(t)*5.3,14.06];G.kv(c(a),e(a),e(b),c(b),4)}G.sk(-9,9,y+9.4,y+9.9,-14.5,14.8,4);for(let i=0;i<24;i++)G.sk(-8.6+i*.73,-8.3+i*.73,y+9.9,y+10.8,14.2,14.5,4);G.sk(-8.8,8.8,y+10.8,y+11.05,14.1,14.6,4);G.sk(-7.5,7.5,y+9.5,y+15,-14,2,2,[3.4,1.2,1.4,3.8]);G.streha(-7.9,7.9,-14.3,2.3,y+15,2.6)},
 // trdnjava na hribu: zidovi po tockah, visina o.v, stolpi s cinami
 trdnjava(G,h,o){const T=o.R;T.forEach((a,i)=>{const b=T[(i+1)%T.length],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(L/16));for(let k=0;k<n;k++){const p=[mx(a[0],b[0],k/n),mx(a[1],b[1],k/n)],q=[mx(a[0],b[0],(k+1)/n),mx(a[1],b[1],(k+1)/n)],y=Math.min(h(...p),h(...q)),Y=Math.max(h(...p),h(...q))+o.v;G.zid(...p,...q,y-5,Y,2.6,0);G.zid(...p,...q,Y,Y+1.5,2,1,[2.6,1.1,.4,-1.6],k*16)}if(a[2]){const y=h(a[0],a[1]),r=a[2];G.ob(a[0],a[1],r*1.08,r*1.08,y-5,y+o.v+4,12,0,0,r,r);G.ob(a[0],a[1],r,r,y+o.v+4,y+o.v+5.5,12,1,[2.6,1.1,.4,-1.6]);G.ob(a[0],a[1],r,r,y+o.v+4,y+o.v+4.1,12,0,0,.1,.1)}})},
 // Korcula: okrogli stolpi starega mesta
 kule(G,h,o){for(const[x,z,r,H]of o.R){const y=Math.max(.6,h(x,z));G.ob(x,z,r*1.12,r*1.12,y-6,y+H*.5,20,0,0,r,r);G.ob(x,z,r,r,y+H*.5,y+H,20,0);G.ob(x,z,r+.7,r+.7,y+H-.2,y+H+1.9,20,1,[2.5,.9,.5,-2.1]);G.ob(x,z,r+.5,r+.5,y+H-.1,y+H,20,0,0,.1,.1)}},
 // Dubrovnik: most ob Gruzu, en pilon v obliki crke A, vrvi v pahljaci
 most(G,h){const L=265,yd=50,B=[.72,.74,.75,0],P=150;G.sk(-L,L,yd-2.6,yd,-7.1,7.1,10,B);for(const s of[-1,1])G.sk(-L,L,yd,yd+1.1,s*7-.12,s*7+.12,10,[.55,.58,.60,0]);const g=Math.max(-6,h(P,0)),T=yd+92;for(const s of[-1,1]){const w=(a,b,y0,y1,k0,k1)=>{const c=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let i=0;i<4;i++){const p=c[i],q=c[(i+1)%4];G.kv([P+p[0]*k0,y0,a+p[1]*k0],[P+q[0]*k0,y0,a+q[1]*k0],[P+q[0]*k1,y1,b+q[1]*k1],[P+p[0]*k1,y1,b+p[1]*k1],10,0,1,0,1,B)}};w(s*17,s*9.5,g-4,yd,2.6,2.3);w(s*9.5,s*1.6,yd,T-22,2.3,1.9)}G.sk(P-2.2,P+2.2,T-24,T,-3.2,3.2,10,B);G.sk(P-2,P+2,yd-5,yd-2.4,-11,11,10,B);
  const V=[.80,.82,.84,0],v=(x,k)=>{for(const s of[-1,1]){const a=[P,T-3-k*1.35,s*1.6],b=[x,yd+.6,s*6.7];G.kv([a[0],a[1],a[2]],[b[0],b[1],b[2]],[b[0],b[1]+.34,b[2]],[a[0],a[1]+.34,a[2]],10,0,1,0,1,V)}};for(let k=0;k<17;k++){v(P-24-(16-k)*17.5,k);if(k<13)v(P+16+(12-k)*7.6,k)}for(const x of[-L+20,-L+62,L-14]){const y=Math.min(yd-4,h(x,0));G.sk(x-2.2,x+2.2,y-4,yd-2.6,-4,4,10,B)}},
 // cerkev z zvonikom: ladja, procelje, zvonik ob strani
 cerkev(G,h,o){const y=h(0,0),l=o.l||22,w=o.w||11,v=o.v||10;G.sk(-w/2,w/2,y-5,y+v,-l,0,o.b?4:0);{const c=0;G.kv([-w/2-.4,y+v,.4],[-w/2-.4,y+v,-l-.4],[c,y+v+w*.28,-l-.4],[c,y+v+w*.28,.4],3);G.kv([w/2+.4,y+v,-l-.4],[w/2+.4,y+v,.4],[c,y+v+w*.28,.4],[c,y+v+w*.28,-l-.4],3);G.kv([-w/2,y+v,.1],[w/2,y+v,.1],[0,y+v+w*.34,.1],[0,y+v+w*.34,.1],o.b?4:0)}G.sk(-1.3,1.3,y-1,y+3.6,0,.1,8);for(let i=0;i<14;i++){const a=i/14*2*PI,b=(i+1)/14*2*PI;G.kv([0,y+v*.72,.12],[Math.cos(a)*1.3,y+v*.72+Math.sin(a)*1.3,.12],[Math.cos(b)*1.3,y+v*.72+Math.sin(b)*1.3,.12],[0,y+v*.72,.12],8)}G.zvonik(o.zx??w/2+o.s/2+.5,o.zz??-o.s,o.s,y,o.H,o)},
 // mestno obzidje (Dubrovnik): venec zidov in stolpov po tockah
 obzidje(G,h,o){const T=o.T;let u=0;for(let i=0;i<T.length;i++){const a=T[i],b=T[(i+1)%T.length],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(L/24));for(let k=0;k<n;k++){const p=[mx(a[0],b[0],k/n),mx(a[1],b[1],k/n)],q=[mx(a[0],b[0],(k+1)/n),mx(a[1],b[1],(k+1)/n)],y=Math.max(.5,Math.min(h(...p),h(...q))),v=Math.max(h(...p),h(...q));u=G.zid(...p,...q,y-7,Math.max(y+17,v+11),4.6,0,0,u);const Y=Math.max(y+17,v+11);G.zid(...p,...q,Y,Y+1.5,4.4,1,[2.6,.8,.45,-1.6],u)}if(a[2]){const y=Math.max(.5,h(a[0],a[1])),r=a[2],H=a[3]||24;G.ob(a[0],a[1],r*1.12,r*1.12,y-8,y+H*.55,20,0,0,r,r);G.ob(a[0],a[1],r,r,y+H*.55,y+H,20,0);G.ob(a[0],a[1],r+.8,r+.8,y+H-.2,y+H+2,20,1,[2.6,.8,.5,-2.2]);G.ob(a[0],a[1],r+.6,r+.6,y+H-.2,y+H-.1,20,0,0,.1,.1)}}},
 zvonik(G,h,o){const y=h(0,0);G.zvonik(0,0,o.s,y,o.H,o);if(o.c){const[l,w,v]=o.c;G.sk(o.s*.8,o.s*.8+l,y-6,y+v,-w/2,w/2,2,[l/4,1.7,v*.5,v*.82]);G.streha(o.s*.8-.5,o.s*.8+l+.5,-w/2-.6,w/2+.6,y+v,w*.24)}if(o.kip){G.sk(-.5,.5,y+o.H+.3,y+o.H+4.3,-.4,.4,7)}},
 // Zadar: sveti Donat, okrogla cerkev 27 m, zraven zvonik stolnice
 donat(G,h){const y=h(0,0);G.ob(0,0,10.6,10.6,y-4,y+17.5,32,2,[8.3,1.1,9,13]);for(const f of[2.3,3.5,4.7])G.ob(Math.cos(f)*10.6,Math.sin(f)*10.6,4,4,y-4,y+16,14,2,[4,.9,8,12]);G.ob(0,0,11.1,11.1,y+17.5,y+19.8,32,3,0,7,7);G.ob(0,0,6.7,6.7,y+19,y+24.5,24,0);G.ob(0,0,7.1,7.1,y+24.5,y+27.4,24,3,0,.2,.2);G.zvonik(32.9,-19.7,8.4,h(32.9,-19.7),56,{nad:4,lin:4.6,kon:.2})},
 // Sibenik: stolnica svetega Jakoba s kamnito kupolo
 jakob(G,h){const y=h(0,0);G.sk(-19,19,y-6,y+12,-7,7,2,[5.4,1.3,3,8.6]);G.sk(-19,19,y+12,y+17.5,-3.7,3.7,2,[4.2,1.5,1.2,4.4]);const n=9;for(let i=0;i<n;i++){const f=PI*i/n,g=PI*(i+1)/n,q=k=>[Math.cos(k)*3.9,y+17.5+Math.sin(k)*3.6];const[a,b]=q(f),[c,d]=q(g);G.kv([-19,b,a],[19,b,a],[19,d,c],[-19,d,c],4)}for(const s of[-1,1])G.kv([-19,y+12,s*7],[19,y+12,s*7],[19,y+15.4,s*3.7],[-19,y+15.4,s*3.7],4);G.ob(10,0,4.6,4.6,y+17,y+26,8,2,[3.5,1.4,2,7]);G.ob(10,0,5,5,y+26,y+30,16,4,0,3.4,3.4);G.ob(10,0,3.4,3.4,y+30,y+32.4,16,4,0,.8,.8);G.ob(10,0,.7,.7,y+32.4,y+36,8,4,0,.1,.1)}
};
// [ime, dolzina, sirina, zasuk (stopinje; z modela proti opazovalcu), model, doseg m, posebnosti]
// polozaji so poravnani s pravimi stavbami v podatkih; b(x,z) = podatkovne stavbe, ki se umaknejo modelu (v osi modela)
const kr=(r,X=0,Z=0)=>(x,z)=>(x-X)**2+(z-Z)**2<r*r;
const D={
 sever:[['Koper, mestni stolp',29696.8,28105.8,4,'zvonik',9000,{s:8.8,H:43,nad:2,lin:5,b:kr(5)}],
  ['Piran, sveti Jurij',17037.4,29735.5,30,'zvonik',11000,{s:7.4,H:46.5,nad:2,lin:4.6,kon:.26,kip:1,b:kr(5)}],
  ['Izola, sveti Maver',24138,28812,-11,'zvonik',8000,{s:6.6,H:39,nad:1,lin:4.6,kon:.3,b:kr(7)}],
  ['Rovinj, sveta Evfemija',20144.6,79486.4,11,'zvonik',14000,{s:8.4,H:60,nad:2,lin:5.4,kon:.27,kip:1,b:kr(5)}],
  ['Pulj, arena',36632,103416,-62,'arena',12000,{b:(x,z)=>(x/86)**2+(z/74)**2<1}],
  ['Trst, mestna hiša',33096,16953,124,'municipio',9000,{b:(x,z)=>Math.abs(x)<50&&z>-14&&z<13}],
  ['Rovinj, stolp z uro',20392,79588,20,'uraR',6000,{b:kr(9)}],
  ['Piran, Benečanka',17050,29858,78,'benecanka',5000,{b:kr(9),kx:12,kz:44}],
  ['Pulj, žerjavi Uljanika',35958,103836,82,'uljanik',14000,{b:(x,z)=>Math.abs(x)<150&&z>-54&&z<8}],
  ['Poreč, Evfrazijeva bazilika',17736,63262,0,'cerkev',9000,{s:6.2,H:36,nad:2,lin:4.4,kon:.22,l:34,w:14,v:12,b:(x,z)=>Math.abs(x)<17&&z>-36&&z<3}],
  ['Umag, zvonik svetega Pelegrina',12688,40226,8,'cerkev',8000,{s:5.8,H:33,nad:1,lin:4.6,kon:.26,l:26,w:13,v:12,b:(x,z)=>Math.abs(x)<17&&z>-28&&z<3}],
  ['Cres, stolp z uro',81010,95066,5,'zvonik',5000,{s:6.4,H:19,nad:1,lin:3.4,kon:.2,b:kr(8)}]],
 zadar:[['Zadar, sveti Donat',92697.8,75006.5,0,'donat',11000,{b:(x,z)=>kr(12)(x,z)||kr(5,32.9,-19.7)(x,z)}],['Šibenik, sveti Jakob',145590.5,117852.9,51,'jakob',7000,{b:kr(9)}],
  ['Šibenik, trdnjava svetega Mihovila',145722,117676,0,'trdnjava',9000,{v:11,R:[[-34,18,5],[-10,34],[22,26,5],[40,2],[26,-24,5],[-8,-30],[-32,-12,4]],b:(x,z)=>(x/46)**2+(z/40)**2<1}],
  ['Mali Lošinj, cerkev svete Marije',33540,27536,142,'cerkev',8000,{s:5.6,H:33,nad:1,lin:4.6,kon:.27,l:30,w:14,v:13,b:(x,z)=>Math.abs(x)<18&&z>-34&&z<4}],
  ['Biograd, sveta Stošija',109912,95056,48,'cerkev',8000,{s:5.4,H:29,nad:1,lin:4.4,kon:.24,l:32,w:14,v:11,b:(x,z)=>Math.abs(x)<18&&z>-34&&z<4}],
  ['Murter, zvonik',121577,108223,0,'cerkev',7000,{s:4.8,H:26,nad:1,lin:4,kon:.24,l:18,w:9,v:8,b:(x,z)=>Math.abs(x)<13&&z>-20&&z<3}],
  ['Vodice, sveti Križ',136820,115242,40,'cerkev',7000,{s:5,H:30,nad:1,lin:4.4,kon:.24,l:24,w:12,v:10,b:(x,z)=>Math.abs(x)<15&&z>-26&&z<3}]],
 dalm:[['Trogir, trdnjava Kamerlengo',33552,14462,78,'kamerlengo',9000,{b:(x,z)=>Math.abs(x)<42&&Math.abs(z)<32}],
  ['Trogir, sveti Lovre',33888,14300,4,'zvonik',11000,{s:8,H:47,nad:3,lin:5.2,kon:.2,b:kr(6)}],['Trogir, sveti Mihovil',33852,14427,4,'zvonik',6000,{s:5.4,H:31,nad:1,lin:4.6,kon:.22,b:kr(5)}],
  ['Komiža, Kaštel',20582,66808,118,'kastel',6000,{b:kr(11)}],
  ['Hvar, Arsenal',49306,52637,78,'arsenal',6000,{b:(x,z)=>Math.abs(x)<11&&Math.abs(z)<17}],['Hvar, Fortica',49326,52360,0,'trdnjava',10000,{v:9,R:[[-52,14,5],[-20,30],[24,26,5],[52,6],[44,-20,5],[0,-30],[-40,-16,5]],b:(x,z)=>(x/60)**2+(z/36)**2<1}],
  ['Korčula, stolpi',105880,75830,0,'kule',8000,{R:[[-88,2,6.5,15],[-84,40,5.5,13],[-60,-78,6,14],[70,-58,5.5,13],[-44,118,6,17]],b:(x,z)=>[[-88,2],[-84,40],[-60,-78],[70,-58],[-44,118]].some(q=>kr(9,...q)(x,z))}],
  ['Makarska, sveti Marko',96048,38618,28,'cerkev',7000,{s:5,H:24,nad:1,lin:4,kon:.24,l:28,w:14,v:12,b:(x,z)=>Math.abs(x)<18&&z>-30&&z<4}],
  ['Milna, Gospa od Blagovijesti',49846,35408,62,'cerkev',7000,{s:5,H:27,nad:1,lin:4.2,kon:.26,l:24,w:12,v:12,b:(x,z)=>Math.abs(x)<15&&z>-26&&z<3}],
  ['Vela Luka, sveti Jožef',72040,76056,95,'cerkev',7000,{s:5,H:27,nad:1,lin:4.2,kon:.24,l:26,w:12,v:11,b:(x,z)=>Math.abs(x)<15&&z>-28&&z<3}],
  ['Dubrovnik, most',183736,107307,46.5,'most',16000],
  ['Split, Dioklecijanova palača',49137.8,15386.3,23,'palaca',13000,{b:(x,z)=>Math.abs(x)<94&&z>-9&&z<9||kr(14,22,-80)(x,z)||kr(9,1,-81)(x,z)}],
  ['Pučišća, kamnolom',0,0,0,'kamnolom',9000,{iz:'kamnolom'}],['Mljet, rimska palača',0,0,0,'polace',7000,{iz:'polace'}],['Mljet, Odisejeva jama',0,0,0,'jama',9000,{iz:'jama'}],
  ['Dubrovnik, obzidje',185917,110401,0,'obzidje',15000,{LL:[[18.10655,42.64165],[18.10760,42.64280,9.5,27],[18.10960,42.64262,0],[18.11160,42.64175,7,18],[18.11225,42.64085,0],[18.11190,42.64020,10,20],[18.11060,42.63955,0],[18.10900,42.63915,6,15],[18.10740,42.63960,0],[18.10650,42.64035,7,17],[18.10610,42.64105,8.5,19]]}]]};
export class Znamenja{
 constructor(svet,karta){this.s=svet;this.k=karta;this.L=[];for(const[i,x,z,a,m,d,o={}]of D[OBM]||[])this.L.push({i,x,z,a:a*PI/180,m,d,o,st:0});this.B=this.L.filter(q=>q.o.b).concat(Object.values(RIVE).map(q=>({x:q[0],z:q[1],a:q[2]*PI/180,o:{b:(x,z)=>x>-8&&x<q[3]+1&&Math.abs(z)<q[4]/2+1}})));this.cak=0}
 // ali je na tem mestu stavba iz podatkov, ki jo nadomesti model
 brisi(x,z){for(const q of this.B){const X=x-q.x,Z=z-q.z;if(Math.abs(X)<240&&Math.abs(Z)<240){const c=Math.cos(q.a),s=Math.sin(q.a);if(q.o.b(X*c+Z*s,Z*c-X*s))return true}}return false}
 // hitra razlicica za eno mestno plosco: samo bliznji modeli, kot izracunan enkrat
 brisec(x,z){const L=this.B.filter(q=>Math.abs(x-q.x)<900&&Math.abs(z-q.z)<900).map(q=>({x:q.x,z:q.z,c:Math.cos(q.a),s:Math.sin(q.a),b:q.o.b}));return L.length?(x,z)=>{for(let i=0;i<L.length;i++){const q=L[i],X=x-q.x,Z=z-q.z;if(X<240&&X>-240&&Z<240&&Z>-240&&q.b(X*q.c+Z*q.s,Z*q.c-X*q.s))return true}return false}:null}
 blizu(x,z){return this.B.some(q=>Math.abs(x-q.x)<1900&&Math.abs(z-q.z)<1900)}
 // kraji brez natancnih koordinat: poisce primerno pobocje oziroma obalo v karti
 lega(q){const h=(x,z)=>this.k.h(x,z);if(!q.o.iz)return;if(q.o.iz==='jama'){const x0=140164,z0=101712;let n=null,m=1e9;for(let a=0;a<48;a++)for(let r=20;r<420;r+=8){const f=a/48*2*PI,x=x0+Math.sin(f)*r,z=z0+Math.cos(f)*r;if(h(x,z)>1.5){const y=h(x+Math.sin(f)*60,z+Math.cos(f)*60),s=r-Math.min(40,y)*2.2;if(y>9&&s<m){m=s;n=[x,z,f]}break}}if(n){let R=0;while(R<440&&h(x0+Math.sin(n[2])*R,z0+Math.cos(n[2])*R)<.1)R+=2;R+=5;q.x=x0+Math.sin(n[2])*R;q.z=z0+Math.cos(n[2])*R;q.a=-n[2]+PI}}
  else if(q.o.iz==='polace'){const x0=125862,z0=95102;let n=null,m=1e9;for(let a=0;a<72;a++){const f=a/72*2*PI;for(let r=24;r<520;r+=6){const x=x0+Math.sin(f)*r,z=z0+Math.cos(f)*r;if(h(x,z)>.6){const y=h(x+Math.sin(f)*40,z+Math.cos(f)*40),s=r+Math.abs(y-7)*9;if(y>2&&s<m){m=s;n=[x+Math.sin(f)*7,z+Math.cos(f)*7,f]}break}}}if(n){q.x=n[0];q.z=n[1];q.a=-n[2]+PI}}
  else{const x0=73400,z0=32100;let n=null,m=1e9;for(let a=0;a<72;a++){const f=a/72*2*PI;for(let r=40;r<1300;r+=14){const x=x0+Math.sin(f)*r,z=z0+Math.cos(f)*r;if(h(x,z)>1){const y=h(x+Math.sin(f)*75,z+Math.cos(f)*75),s=r-Math.min(y,46)*9;if(y>16&&s<m){m=s;n=[x+Math.sin(f)*16,z+Math.cos(f)*16,f]}break}}}if(n){q.x=n[0];q.z=n[1];q.a=-n[2]+PI}}}
 gradi(q){this.lega(q);const G=gradnik(),c=Math.cos(q.a),s=Math.sin(q.a),h=(x,z)=>this.k.h(q.x+c*x-s*z,q.z+s*x+c*z);const o={...q.o};if(o.LL)o.T=o.LL.map(([lo,la,r,H])=>{const[x,z]=this.k.vXZ(lo,la);return[x-q.x,z-q.z,r,H]});G.lega(0,0,q.a);MOD[q.m](G,h,o);const g=G.konec();g.computeBoundingSphere();const m=this.s.mat(S,{side:THREE.DoubleSide});m.uniforms={...this.s.U,plos:{value:new THREE.Vector3()}};const x=new THREE.Mesh(g,m);x.frustumCulled=false;x.renderOrder=1.65;x.visible=false;this.s.scena.add(x);q.g=x;q.st=1;q.tri=g.getIndex().count/3}
 osvezi(x,y,z,dt=0){let c=null;this.cak-=dt;for(const q of this.L){const d=Math.hypot((q.x||x)-x,(q.z||z)-z);if(q.o.iz&&!q.st){const r={jama:[140164,101712],polace:[125862,95102],kamnolom:[73400,32100]}[q.o.iz];if(Math.hypot(r[0]-x,r[1]-z)<q.d*.8)c||=[q,...r]}else if(!q.st&&d<q.d*.92)c||=[q,q.x,q.z];if(q.g){const v=d<q.d&&y<4000;q.g.visible=v;if(v)q.g.material.uniforms.plos.value.set(q.x-x,0,q.z-z)}}
  // gradi se eno na enkrat, sele ko so tla natancna in karta nima svojega dela
  if(c&&this.cak<=0&&!this.k.zadnjeOpr&&(this.k.fino(c[1],c[2])||(c[0].cas=(c[0].cas||0)+1)>40)){this.cak=.6;try{this.gradi(c[0])}catch(e){console.warn('znamenje',c[0].i,e);c[0].st=2}}else if(this.cak<=0)this.cak=.25}
}
