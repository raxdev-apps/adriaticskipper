// Prihod v prvi pristan: osem sekund leta z odprtega morja mimo galebov do colna, brez oken vmes. Dotik ga preskoci.
import {PRISTAN} from './marina.js';
const $=i=>document.getElementById(i),mx=(a,b,t)=>a+(b-a)*t,gl=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)},kot=d=>Math.atan2(Math.sin(d),Math.cos(d));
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
