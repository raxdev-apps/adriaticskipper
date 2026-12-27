import {PRISTAN} from './marina.js';
// Prolog, pol minute: igralec takoj krmari v viharju proti luci, odloci se in slika ugasne. Enkrat, ob novi zgodbi. Razpleta ne pove.
const $=i=>document.getElementById(i);
const V1=[['tonci','Franc! Vihar prihaja nate, obrni v zavetje!'],['nono','Ne morem, Tonči. Pred mano je luč!']],
 V2=[['nono','Čoln. In na njem so ljudje!'],['tonci','Franc? Krrr ... ne sliš ... Krrrr!']];
export function prolog(A){
 let f=-1,t=0,po=null,L=null,izb=0,st=0;const E=$('prolog'),B=document.body;
 const nap=b=>{const e=$('prN');if(e.textContent!==b)e.textContent=b;e.hidden=!b};
 const crno=(a,b,c='')=>{const e=$('prC');$('prA').textContent=a;$('prB').textContent=b;e.className=c;e.hidden=false;for(const q of e.children){q.style.animation='none';q.offsetWidth;q.style.animation=''}};
 const naprej=n=>{f=n;t=0};
 const spredaj=(d,o=0)=>{const b=A.jad.s,a=b.h+o;return[b.x+Math.sin(a)*d,b.z-Math.cos(a)*d]};
 const konec=()=>{if(f<0||f===99)return;f=99;try{localStorage.setItem('as-prolog',String(izb||1))}catch{}A.gov().utihni();const g=po;po=null;A.senca(null);A.vm().prehod(()=>{f=-1;L=null;$('prC').hidden=true;B.classList.remove('prolog');E.hidden=true;A.vrni();g?.()})};
 $('prX').onclick=konec;
 for(const[i,v]of[['prD1',1],['prD2',2]])$(i).onclick=()=>{if(f!==3)return;izb=v;$('prI').hidden=true;A.gov().utihni();A.strela(400);crno('Kaj je tisto noč storil Franc,','ni povedal nikomur.','hit');naprej(4)};
 return{get tece(){return f>=0},get tema(){return f===0||f===4||f===99},kaz:()=>f>=1&&f<4&&L?{x:L.x,z:L.z,t:'g'}:null,
  zacni(g){po=g;izb=0;f=0;t=0;L=null;B.classList.add('prolog');E.hidden=false;$('prI').hidden=true;nap('');crno('Jadran','Neke noči pred štiridesetimi leti');A.pripravi()},
  korak(dt){if(f<0||f===99)return;t+=dt;const b=A.jad.s,G=A.gov();b.trup=100;b.vdor=0;b.gor=A.jad.T.gor;b.tone=0;if(Math.abs(b.fi)>.6)b.fi*=.95;if(f>0&&f<4)A.pozeni(dt);
   if(f===0){if(t>2.3){$('prC').hidden=true;const[x,z]=spredaj(240,.6);L=A.coln(x,z);A.strela(600);G.reci(V1.slice(),1);nap('Zavrti krmilo proti luči!');st=0;naprej(1)}}
   else if(f===1){const D=Math.hypot(L.x-b.x,L.z-b.z);if(t>7&&t<8)nap('');if(t>5+st*6){st++;A.strela(500+Math.random()*700)}if(D<80||t>20){if(D>130){const[x,z]=spredaj(95,.1);L.x=x;L.z=z}nap('');A.strela(300);G.reci(V2.slice(),1);naprej(2)}}
   else if(f===2){if(t>4.2||!G.tece&&t>1){$('prI').hidden=false;naprej(3)}}
   else if(f===4&&t>3)konec()}}}
// Prihod v prvi pristan: osem sekund leta z odprtega morja mimo galebov do colna, brez oken vmes. Dotik ga preskoci.
const mx=(a,b,t)=>a+(b-a)*t,gl=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)},kot=d=>Math.atan2(Math.sin(d),Math.cos(d));
export function prihod(A){
 let t=-1,po=null,T=7.8,hit=1;const E=$('prihod'),B=document.body,mirno=matchMedia('(prefers-reduced-motion:reduce)').matches;
 E.onclick=()=>{if(t>=0&&t>.6)hit=5};
 return{get tece(){return t>=0},
  zacni(f){if(!PRISTAN){f?.();return}po=f;t=0;hit=mirno?6:1;B.classList.add('prihod');E.hidden=false;for(const e of E.children){e.style.animation='none';e.offsetWidth;e.style.animation=''}},
  // k: polozaj kamere, rot: Euler; oboje je ze postavljeno na koncno lego ob colnu
  kam(dt,k,rot,b,h){if(t<0)return;t+=dt*hit;const u=Math.min(1,t/T),e=u<.5?2*u*u*(1.15-.3*u):1-Math.pow(1-u,2.4)*1.32*(1-.10*u),q=Math.max(0,Math.min(1,e)),P=PRISTAN,
    S=[b.x-400,44,b.z-120],C=[b.x-120,7,b.z-62],K=[k.x,k.y,k.z],p=S.map((v,i)=>(1-q)*(1-q)*v+2*q*(1-q)*C[i]+q*q*K[i]);
   p[1]=Math.max(p[1],h(p[0],p[2])+1.8);const L=[mx(P.x+8,b.x,gl(.55,1,q)*.0),7,mx(P.z-6,b.z,0)],dx=L[0]-p[0],dz=L[2]-p[2],az=Math.atan2(dx,-dz),ni=Math.atan2(p[1]-L[1],Math.hypot(dx,dz))+.10*(1-q),w=gl(.62,1,q),y1=-az,x1=-ni;
   k.x=p[0];k.y=p[1];k.z=p[2];rot.set(mx(x1,rot.x,w),y1+kot(rot.y-y1)*w,rot.z*w);
   if(t>=T){t=-1;B.classList.remove('prihod');E.hidden=true;const f=po;po=null;f?.()}}}}
