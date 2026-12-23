// Krajevni veter: tok okoli otokov in skozi kanale (mreza 64 x 64, 19 km), zavetrje, pospesek burje pod gorami in sunki.
// Sunki so ista funkcija kot temne lise v sencilniku morja: kar vidis na vodi, to pride v jadra.
import * as THREE from './three.min.js';
const mixx=(a,b,t)=>a+(b-a)*t;const N=64,C=300,S=N*C,om=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),gl=(a,b,x)=>{const t=om((x-a)/(b-a));return t*t*(3-2*t)};
export const SUNKI={maestral:.30,jugo:.26,burja:.72,bonaca:.85,nevera:.55,oluja:.34,orkan:.42};
export class Veter{
 constructor(svet,karta){this.s=svet;this.k=karta;this.h=new Float32Array(N*N);this.c=new Float32Array(N*N);this.f=new Float32Array(N*N);this.st=0;this.A=null;this.B=null;this.m=1;
  this.d=new Uint8Array(N*N*4).fill(128);const t=this.t=new THREE.DataTexture(this.d,N,N);t.magFilter=t.minFilter=THREE.LinearFilter;t.needsUpdate=true;Object.assign(svet.U,{vetT:{value:t},vetP:{value:new THREE.Vector4(0,0,S,0)},prog:{value:0}});this.sum=svet.U.sum.value.image.data;this.zd={x:0,z:0,v:0,sunek:0,fak:1,sm:0}}
 // racun se razdeli na vec slik, da nikoli ne zatakne
 delaj(x,z){const s=this.s,kl=s.vetr+(s.novi?'*':s.meh?'|'+Math.round(Math.atan2(s.smV[0],-s.smV[1])/.44):'');if(this.st===0){if(this.m<1)return;const a=this.B;if(s.novi||(a&&a.kl===kl&&Math.hypot(x-a.x-S/2,z-a.z-S/2)<S*.17))return;this.n={x:Math.round((x-S/2)/C)*C,z:Math.round((z-S/2)/C)*C,kl,u:new Float32Array(N*N*3)};this.st=1;this.i=0;this.f.fill(0);[this.vx,this.vz]=s.smV;return}
  const n=this.n,h=this.h,c=this.c,f=this.f;
  if(this.st===1){for(let e=Math.min(N*N,this.i+256);this.i<e;this.i++){const i=this.i%N,j=this.i/N|0,X=n.x+(i+.5)*C,Z=n.z+(j+.5)*C;h[this.i]=Math.max(0,this.k.h(X,Z));const H=h[this.i],p=(this.s.vetr==='burja')?gl(180,480,H):0;c[this.i]=mixx(1/(1+(H/75)**2)+.05,.95,p)}if(this.i>=N*N){this.st=2;this.i=0}return}
  if(this.st===2){const vx=this.vx,vz=this.vz;for(let q=0;q<2;q++)for(let r=0;r<2;r++)for(let j=1;j<N-1;j++)for(let i=1+(j+r)%2;i<N-1;i+=2){const a=j*N+i,cc=c[a],e=2*cc*c[a+1]/(cc+c[a+1]),w=2*cc*c[a-1]/(cc+c[a-1]),d=2*cc*c[a+N]/(cc+c[a+N]),u=2*cc*c[a-N]/(cc+c[a-N]);f[a]+=1.65*((e*(f[a+1]+vx)+w*(f[a-1]-vx)+d*(f[a+N]+vz)+u*(f[a-N]-vz))/(e+w+d+u)-f[a])}if(++this.i>=40){this.st=3;this.i=0}return}
  // hitrost iz toka, potem zavetrje: isci hribe v smeri, od koder piha
  const bu=(s.vetr==='burja'),u=n.u;for(let e=Math.min(N*N,this.i+128);this.i<e;this.i++){const a=this.i,i=a%N,j=a/N|0,r=i<1||j<1||i>N-2||j>N-2;let X=this.vx,Z=this.vz;if(!r){X+=(f[a+1]-f[a-1])/2;Z+=(f[a+N]-f[a-N])/2}let z=1,pad=0,tu=0;
    let x=i,y=j;for(let d=1;d<26;d++){const p=Math.max(1,Math.min(N-2,Math.round(x))),w=Math.max(1,Math.min(N-2,Math.round(y)))*N+p;let gx=this.vx+(f[w+1]-f[w-1])/2,gz=this.vz+(f[w+N]-f[w-N])/2;const gg=Math.hypot(gx,gz)||1;x-=gx/gg;y-=gz/gg;if(x<0||y<0||x>N-1||y>N-1)break;const H=h[Math.round(y)*N+Math.round(x)],m=d*C;if(H<8)continue;const L=H*(bu?mixx(6,.15,gl(180,480,H)):6)+100,q=Math.exp(-((m/L)**2));z=Math.min(z,1-.78*q);tu=Math.max(tu,Math.exp(-((m/(H*16+200))**2)));if(bu&&H>300)pad=Math.max(pad,gl(300,1100,H)*Math.exp(-((Math.max(0,m-1800)/4200)**2)))}
    const l=Math.hypot(X,Z)||1,F=om(l,.35,1.55)*z*(1+.34*pad);u[a*3]=X/l*F;u[a*3+1]=Z/l*F;u[a*3+2]=om(tu*.8+pad*.5)}
  if(this.i>=N*N){this.A=this.B;this.B=n;this.m=this.A&&(this.A.kl===n.kl||this.s.auto)?0:1;this.st=0;const d=this.d;for(let a=0;a<N*N;a++){d[a*4]=om(Math.hypot(u[a*3],u[a*3+1])/2)*255;d[a*4+1]=u[a*3+2]*255;d[a*4+3]=255}this.t.needsUpdate=true;this.s.U.vetP.value.set(n.x,n.z,S,1)}}
 polje(P,x,z){const a=om((x-P.x)/C-.5,0,N-1.001),b=om((z-P.z)/C-.5,0,N-1.001),i=a|0,j=b|0,p=a-i,q=b-j,u=P.u,o=[0,0,0];for(let k=0;k<3;k++){const e=(j*N+i)*3+k;o[k]=(u[e]*(1-p)+u[e+3]*p)*(1-q)+(u[e+N*3]*(1-p)+u[e+N*3+3]*p)*q}return o}
 T(u,v,k){u=(u-Math.floor(u))*256-.5;v=(v-Math.floor(v))*256-.5;const i=Math.floor(u),j=Math.floor(v),p=u-i,q=v-j,g=(a,b)=>this.sum[(((b&255)<<8)+(a&255))*4+k];return((g(i,j)*(1-p)+g(i+1,j)*p)*(1-q)+(g(i,j+1)*(1-p)+g(i+1,j+1)*p)*q)/255}
 // veter v tocki: vektor (m/s, kam piha), hitrost v vozlih, sunek 0-1
 v(x,z,t){const s=this.s,U=s.U,zm=s.zm||0,A=Math.min(.95,(s.sunk??SUNKI[s.vetr])*(1+.35*zm))*s.jak*(s.sg??1),[sx,sz]=s.smG;let o=[...s.smV,0];if(this.B){o=this.polje(this.B,x,z);if(this.m<1&&this.A){const b=this.polje(this.A,x,z);o=o.map((q,i)=>b[i]+(q-b[i])*this.m)}}
  const px=x-U.kA.value.x+U.kP.value.x,pz=z-U.kA.value.y+U.kP.value.y,a=px*sx+pz*sz,b=-px*sz+pz*sx,n1=this.T((a*.8-t*11)/520,b/520,0),n2=this.T((a-t*14)/170,b*1.3/170,1),re=gl(.44,.66,n1*.65+n2*.35)*(s.sg??1),fk=Math.hypot(o[0],o[1]);
  const m=s.vozli*(1-A*.42+A*1.05*re)*(1+(.10+.22*o[2])*(n2-.5)*2*(s.sg??1)),k=(n1-.5)*(A*.7+zm*zm*2.6*(s.sg??1))+(n2-.5)*o[2]*.9*(s.sg??1),c=Math.cos(k),d=Math.sin(k),q=m*.5144;return{x:(o[0]*c-o[1]*d)*q,z:(o[0]*d+o[1]*c)*q,v:m*fk,sunek:re*gl(.35,.8,fk),fak:fk}}
 korak(dt,x,z,t,racun=true){if(racun||this.st)this.delaj(x,z);if(this.m<1)this.m=Math.min(1,this.m+dt*.5);this.zd=this.v(x,z,t);this.s.vozliZdaj=this.zd.v;const A=(this.s.sunk??SUNKI[this.s.vetr])*this.s.jak*(this.s.sg??1);this.s.U.sun.value=Math.min(1,A*1.5)}
}
