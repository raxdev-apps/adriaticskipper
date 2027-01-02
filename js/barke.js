// Veliki ribiski ladji: barka Galeb (13,4 m, lesena vlecna barka) in oceanska ladja Nevera (23 m, jeklena).
import {krog,krogla,zaboj,mreze,vedro,vrv,bocnaLuc,splav} from './ribici.js';
import {zobla,zaobli} from './motorni.js';
import {palica,loputa} from './jadra.js';
const PI=Math.PI,mx=(a,b,t)=>a+(b-a)*t,om=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const bl=(a,b,c,d,u,v)=>[0,1,2].map(i=>mx(mx(a[i],b[i],u),mx(d[i],c[i],u),v));
// stena s pravimi odprtinami; L = okna po sirini, st = steklo (37 je od znotraj prozorno)
export function stena({kv,cev},a,b,c,d,L,v0,v1,m,st,r=.022){let p=0;const q=(u0,u1,w0,w1,t)=>kv(bl(a,b,c,d,u0,w0),bl(a,b,c,d,u1,w0),bl(a,b,c,d,u1,w1),bl(a,b,c,d,u0,w1),t);if(!L.length)return q(0,1,0,1,m);q(0,1,0,v0,m);q(0,1,v1,1,m);for(const[e,f]of L){q(p,e,v0,v1,m);q(e,f,v0,v1,st);cev([[e,v0],[f,v0],[f,v1],[e,v1],[e,v0]].map(k=>bl(a,b,c,d,...k)),r,21,0,4);p=f}q(p,1,v0,v1,m)}
export const okna=(n,rob,raz)=>Array.from({length:n},(_,i)=>{const w=(1-2*rob-(n-1)*raz)/n,a=rob+i*(w+raz);return[a,a+w]});
// hisa: spredaj z0 (nagib nad vrhom), zadaj z1, polsirini w0 (spodaj) in w1 (zgoraj)
export function hisa(G,{z0,z1,w0,w1,y0,y1,nag=0,sp=[],bo=[],za=[],v0=.55,v1=.9,m=1,st=37}){const Z=y=>z0+(y-y0)/(y1-y0)*nag;
 stena(G,[-w0,y0,z0],[w0,y0,z0],[w1,y1,z0+nag],[-w1,y1,z0+nag],sp,v0,v1,m,st);for(const s of[-1,1])stena(G,[s*w0,y0,z0],[s*w0,y0,z1],[s*w1,y1,z1],[s*w1,y1,z0+nag],bo,v0,v1,m,st);stena(G,[-w0,y0,z1],[w0,y0,z1],[w1,y1,z1],[-w1,y1,z1],za,v0,v1,m,st);/* zaobljeni vogali */for(const s of[-1,1]){G.cev([[s*(w0-.02),y0,z0+.02],[s*(w1-.02),y1,z0+nag+.02]],.055,m,0,9);G.cev([[s*(w0-.02),y0,z1-.02],[s*(w1-.02),y1,z1-.02]],.055,m,0,9)}}
// streha z rahlim lokom
export function streha(G,w,z0,z1,y,m=1,l=.06,deb=.09){const H=deb+l*.6;zobla(G,-w-.05,w+.05,y-.012,y+H,z0-.05,z1+.05,m,{t:Math.min(.055,H*.45),e:.085,nu:40});G.mreza((u,v)=>[(u*2-1)*(w+.03),y-.010,mx(z0-.03,z1+.03,v)],1,1,m);G.cev([[-w-.05,y+.012,z0+.05],[-w-.05,y+.012,z1-.05]],.016,m,0,6);G.cev([[w+.05,y+.012,z0+.05],[w+.05,y+.012,z1-.05]],.016,m,0,6)}
export const ograja=({cev},T,h,n,r=.016,k=2)=>{for(const p of T)cev([p,[p[0],p[1]+h,p[2]]],r,n,0,5);for(let i=1;i<=k;i++)cev(T.map(p=>[p[0],p[1]+h*i/k,p[2]]),i===k?r:r*.7,n,0,5)};
export const obroc=(G,x,y,z,r,os,m1=1,m2=42)=>{for(let k=0;k<8;k++){const L=[];for(let i=0;i<=3;i++){const a=(k+i/3)/8*2*PI,c=r*Math.cos(a),s=r*Math.sin(a);L.push(os==='z'?[x+c,y+s,z]:os==='x'?[x,y+s,z+c]:[x+c,y,z+s])}G.cev(L,r*.22,k%2?m1:m2,0,6)}};
export const vrata=({kv,cev,sk},x,y,z,w,h,s)=>{const X=x+s*.012;kv([X,y,z-w/2],[X,y,z+w/2],[X,y+h,z+w/2],[X,y+h,z-w/2],19);cev([[X,y,z-w/2],[X,y+h,z-w/2],[X,y+h,z+w/2],[X,y,z+w/2]],.022,1,0,4);kv([X+s*.004,y+h*.60,z-w*.28],[X+s*.004,y+h*.60,z+w*.28],[X+s*.004,y+h*.88,z+w*.28],[X+s*.004,y+h*.88,z-w*.28],5)};
export const valj=({cev},x0,x1,y,z,r,m,n=16)=>cev([[x0,y,z],[x0+.001,y,z],[x1-.001,y,z],[x1,y,z]],v=>v<.1||v>.9?.001:r,m,0,n);
export const radar=(G,x,y,z,k=1)=>{zobla(G,x-.13*k,x+.13*k,y-.02,y+.20*k,z-.15*k,z+.15*k,1,{t:.05*k,e:.5,nu:18});G.cev([[x,y+.18*k,z],[x,y+.26*k,z]],.045*k,21,0,8);zobla(G,x-.62*k,x+.62*k,y+.235*k,y+.335*k,z-.065*k,z+.065*k,1,{t:.035*k,e:.25,nu:20});G.cev([[x-.55*k,y+.285*k,z+.068*k],[x+.55*k,y+.285*k,z+.068*k]],.010*k,21,0,5)};
export const luc=(G,x,y,z)=>{zobla(G,x-.11,x+.11,y-.06,y+.07,z-.08,z+.08,21,{t:.04,e:.3,nu:14});G.sk(x-.085,x+.085,y-.10,y-.055,z-.06,z+.06,17,0,.01)};
// trup z ograjo ob palubi: vis(t) = globina palube pod robom
export function velTrup(G,H,ZK,vis,zun,not,pal,rR,rM){const{mreza,cev,kv,sk}=G,{bok,rob,zz,pre}=H,P=t=>rob(t)-vis(t),X=(t,y)=>{let a=0,b=1;for(let i=0;i<14;i++){const u=(a+b)/2;pre(t,u)[1]<y?a=u:b=u}return pre(t,a)[0]};// sirina trupa na dani visini
 for(const s of[-1,1]){mreza((u,v)=>{const t=Math.pow(v,1.2),q=pre(t,u);return[s*q[0],q[1],zz(t)]},20,52,zun);mreza((u,v)=>{const t=mx(.01,.994,v),y=mx(P(t),rob(t),u);return[s*Math.max(.01,X(t,y)-.10),y,zz(t)]},3,64,not);const A=[];for(let i=0;i<=44;i++){const t=i/44;A.push([s*(bok(t)-.04),rob(t)+.02,zz(t)])}cev(A,rR,rM,0,8)}
 const n=14;for(let i=0;i<n;i++){const a=pre(1,i/n),b=pre(1,(i+1)/n);kv([-a[0],a[1],ZK],[a[0],a[1],ZK],[b[0],b[1],ZK],[-b[0],b[1],ZK],zun)}kv([-bok(1)+.05,P(1),ZK-.09],[bok(1)-.05,P(1),ZK-.09],[bok(1)-.05,rob(1),ZK-.09],[-bok(1)+.05,rob(1),ZK-.09],not);sk(-bok(1),bok(1),rob(1)-.02,rob(1)+.05,ZK-.12,ZK+.02,rM,0,.015);
 mreza((u,v)=>{const t=mx(.012,.996,v);return[(u*2-1)*Math.max(.01,X(t,P(t))-.08),P(t)+.03*(1-(u*2-1)**2),zz(t)]},8,40,pal);
 // odprtine za vodo v ograji
 for(const s of[-1,1])for(const t of[.42,.56,.70,.84]){const x=s*(bok(t)+.004),y=P(t)+.03,z=zz(t);kv([x,y,z-.24],[x,y,z+.24],[x,y+.14,z+.24],[x,y+.14,z-.24],21)}return P}
function vijak(G,x,y,z,r){G.cev([[x,y,z-1.2*r],[x,y,z+.15*r]],.10*r,4,0,8);for(let i=0;i<4;i++){const a=i/4*2*PI;G.mreza((u,v)=>{const q=r*(.12+.88*v),w=(u-.5)*(1.1-.35*v);return[x+q*Math.cos(a+w),y+q*Math.sin(a+w),z+(u-.5)*.35*r]},3,3,22)}}

export function modelBarka(G,H){const{mreza,cev,kv,vrt,konec}=G,sk=zaobli(G),{bok,rob,zz,tz,pre}=H,ZK=6.7,vis=t=>mx(.42,.62,om((t-.06)/.3)),P=velTrup(G,H,ZK,vis,46,1,2,.06,19),py=z=>P(tz(z)),VR=4;
 cev([[0,-.7,-6.35],[0,.4,-6.68],[0,rob(0)+.03,-6.74],[0,rob(0)+.26,-6.76]],.075,1,0,8);
 // odbojna letev (rdeca) in modri rob
 for(const s of[-1,1]){const A=[],B=[];for(let i=0;i<=26;i++){const t=mx(.36,.995,i/26);A.push([s*(bok(t)+.03),mx(.80,.62,(t-.36)/.64),zz(t)])}cev(A,.065,22,0,6);for(let i=0;i<=40;i++){const t=i/40;B.push([s*(bok(t)+.012),rob(t)-.30,zz(t)])}cev(B,.035,1,0,5)}
 // krmarnica in nizji zadnji del
 const Y=py(-2.6),YK=Y+2.42;hisa(G,{z0:-3.05,z1:-.55,w0:1.22,w1:1.12,y0:Y-.05,y1:YK,nag:.28,sp:okna(3,.06,.05),bo:[[.14,.46],[.54,.82]],za:[],v0:.60,v1:.92});streha(G,1.34,-3.10,-.40,YK,1);
 for(const s of[-1,1])cev([[s*1.24,Y+1.36,-3.06+.16],[s*1.20,Y+1.36,-.55]],.02,43,0,5);cev([[-1.21,Y+1.36,-2.92],[1.21,Y+1.36,-2.92]],.02,43,0,5);
 const YH=Y+2.02;hisa(G,{z0:-.55,z1:1.75,w0:1.22,w1:1.18,y0:py(1)-.05,y1:YH,sp:[],bo:[[.60,.86]],za:[],v0:.56,v1:.80,st:5});streha(G,1.30,-.52,2.05,YH,1);
 for(const s of[-1,1]){vrata(G,s*1.21,py(-.1)+.04,.12,.68,1.72,s)}vrata({...G,kv:(a,b,c,d,m)=>G.kv(...[a,b,c,d].map(q=>[q[2]-1.75,q[1],q[0]+.0]),m),cev:(L,r,m,d,n)=>G.cev(L.map(q=>[q[2]-1.75,q[1],q[0]]),r,m,d,n)},1.755,py(1.7)+.04,1.40,.70,1.70,1);
 // notranjost krmarnice
 G.lj.push({x:0,y:0,z:-1.58,stoji:1,tla:Y,volan:[0,Y+1.02,-2.12,.34,0]});
 sk(-1.05,1.05,Y,Y+1.12,-2.72,-2.30,1,0,.04,21);sk(.35,.80,Y+1.12,Y+1.34,-2.66,-2.50,21,0,.02);kv([.38,Y+1.14,-2.495],[.77,Y+1.14,-2.495],[.77,Y+1.32,-2.495],[.38,Y+1.32,-2.495],44);cev(krog(26,a=>[.0+.34*Math.cos(a),Y+1.02+.34*Math.sin(a),-2.12]),.022,19,0,6);for(let i=0;i<6;i++){const a=i/6*2*PI;cev([[0,Y+1.02,-2.14],[.42*Math.cos(a),Y+1.02+.42*Math.sin(a),-2.12]],.014,19,0,5)}cev([[0,Y+1.02,-2.30],[0,Y+1.02,-2.10]],.04,VR,0,8);kv([-1.15,Y+.01,-3.0],[1.15,Y+.01,-3.0],[1.15,Y+.01,-.6],[-1.15,Y+.01,-.6],2);
 // oprema na strehi
 for(const s of[-1,1])obroc(G,s*.98,YK+.62,-2.74,.36,'z',1,s<0?42:42);ograja(G,[[-1.22,YK+.09,-.5],[-1.22,YK+.09,-1.6],[-1.22,YK+.09,-2.75],[1.22,YK+.09,-2.75],[1.22,YK+.09,-1.6],[1.22,YK+.09,-.5]],.46,1,.014,1);zobla(G,-.32,.57,YK+.10,YK+.46,-1.38,-.84,1,{t:.10,e:.24,nu:26});for(const x of[-.10,.35])cev([[x,YK+.10,-1.395],[x,YK+.38,-1.395],[x,YK+.475,-1.28],[x,YK+.475,-.94],[x,YK+.38,-.825],[x,YK+.10,-.825]],.014,21,0,6);radar(G,-.45,YK+.1,-1.9,.8);cev([[.75,YK+.1,-1.7],[.80,YK+2.9,-1.6]],.012,1,0,5);cev([[-.9,YK+.1,-.8],[-1.0,YK+2.5,-.7]],.010,1,0,5);cev([[.45,YK+.1,-2.55],[.45,YK+.24,-2.55]],.03,VR,0,6);vrt([[0,-.10],[.09,-.09],[.14,.02],[.13,.07],[0,.07]],.45,YK+.32,-2.55,4,14);krogla(G,.45,YK+.34,-2.66,.08,17);
 for(const s of[-1,1]){bocnaLuc(G,s,1.17,Y+2.20,-2.30,1.3);cev([[s*1.20,Y+1.10,-2.85],[s*1.29,Y+1.10,-2.78],[s*1.27,Y+1.10,-.75],[s*1.18,Y+1.10,-.68]],.018,4,0,7);cev([[s*1.20,py(1)+1.15,.42],[s*1.28,py(1)+1.15,.48],[s*1.28,py(1)+1.15,1.58],[s*1.20,py(1)+1.15,1.64]],.018,4,0,7)}loputa(G,()=>YK+.126,0,-2.05,.30,.26);
 // jambor z dvigalom, pripone, luci
 const JY=YH+5.6,JZ=.35;cev([[0,YH,JZ],[0,JY,JZ+.1]],v=>mx(.11,.06,v),1,0,10);palica(G,[[-.95,JY-1.35,JZ+.08],[.95,JY-1.35,JZ+.08]],.045,1,0,10);palica(G,[[0,YH+.75,JZ+.1],[0,YH+3.1,5.6]],v=>mx(.085,.055,v),1,0,12);cev([[0,YH+3.05,5.5],[0,JY-.5,JZ+.12]],.010,6,0,4);cev([[0,YH+3.05,5.55],[0,YH+1.35,5.55]],.010,6,0,4);zobla(G,-.065,.065,YH+1.12,YH+1.38,5.46,5.64,22,{t:.05,e:.4,nu:14});cev(Array.from({length:10},(_,i)=>{const a=-PI*.5+i/9*PI*1.45;return[0,YH+.98+.075*Math.sin(a)*-1,5.55+.075*Math.cos(a)]}),.016,4,0,7);cev([[0,YH+1.14,5.55],[0,YH+1.05,5.55]],.016,4,0,7);
 cev([[0,JY-.1,JZ+.05],[0,rob(0)+.24,-6.72]],.010,6,0,4);for(const s of[-1,1]){cev([[0,JY-.3,JZ+.08],[s*(bok(tz(-.4))-.06),rob(tz(-.4)),-.4]],.010,6,0,4);cev([[0,JY-.3,JZ+.08],[s*(bok(tz(2.1))-.06),rob(tz(2.1)),2.1]],.010,6,0,4);luc(G,s*.8,JY-1.44,JZ+.08);for(let i=0;i<6;i++)cev([[s*mx(.60,.22,(i+.5)/6)*1.0,YH+.2+i*.42,JZ+.02],[s*.02,YH+.2+i*.42,JZ+.02]],.009,VR,0,4)}sk(-.05,.05,JY,JY+.12,JZ+.05,JZ+.15,17,0,.02);cev([[0,JY,JZ+.1],[0,JY+.9,JZ+.1]],.012,1,0,4);
 // lok na krmi z rdeco senco in skripci
 const ky=py(5),LY=ky+2.35;for(const s of[-1,1]){cev([[s*1.62,ky,5.35],[s*1.55,LY,5.45]],.05,1,0,8);cev([[s*1.58,ky,3.1],[s*1.50,LY+.05,3.0]],.035,1,0,6);cev([[s*1.50,LY+.05,3.0],[s*1.55,LY,5.45]],.03,1,0,6);cev(krog(14,a=>[s*1.05,LY-.34+.14*Math.sin(a),5.52+.14*Math.cos(a)]),.035,VR,0,6);cev([[s*1.05,LY,5.48],[s*1.05,LY-.2,5.5]],.02,VR,0,5)}cev([[-1.55,LY,5.45],[1.55,LY,5.45]],.055,1,0,8);cev([[-1.5,LY+.05,3.0],[1.5,LY+.05,3.0]],.035,1,0,6);
 mreza((u,v)=>[(u*2-1)*1.52,LY+.06+.10*(1-(u*2-1)**2)-.05*Math.sin(v*PI*2)**2,mx(2.98,5.0,v)],10,8,22);mreza((u,v)=>[(u*2-1)*1.52,LY+.06-.16*v*(.8+.2*Math.sin(u*50)),5.0],30,1,22);
 // vitel z mrezo, zaboji z ulovom, mreze, boje
 valj(G,-.75,.75,py(2.7)+.50,2.72,.30,33);for(const s of[-1,1]){valj(G,s*.76,s*.82,py(2.7)+.50,2.72,.42,43,18);sk(Math.min(s*.84,s*.96),Math.max(s*.84,s*.96),py(2.7),py(2.7)+.62,2.56,2.88,21,0,.03);valj(G,s*.96,s*1.18,py(2.7)+.50,2.72,.11,VR,12)}
 mreze(G,-.75,py(4.4),4.6,.62,.42,.70);for(const[x,z,h,u]of[[.55,3.75,0,1],[.55,3.75,.24,1],[1.12,3.75,0,0],[.55,4.30,0,1],[1.12,4.30,0,1],[1.12,4.30,.24,0]])zaboj(G,x,z,py(z)+.03+h,u,.26,.22);vedro(G,.15,py(4.9)+.03,5.2);vrv(G,1.0,py(5.8)+.03,5.75,.26);
 // premec: vitlo, sidro, bitve, ograja
 valj(G,-.32,.32,py(-4.5)+.32,-4.5,.17,VR,14);sk(-.18,.18,py(-4.5),py(-4.5)+.42,-4.62,-4.38,21,0,.03);for(const s of[-1,1]){cev([[s*.35,py(-5.2),-5.2],[s*.35,py(-5.2)+.42,-5.2]],.05,21,0,8);cev([[s*(bok(tz(6.1))-.25),py(6.1),6.1],[s*(bok(tz(6.1))-.25),py(6.1)+.5,6.1]],.05,21,0,8);
  const T=[];for(let i=0;i<=5;i++){const t=mx(.02,.27,i/5);T.push([s*(bok(t)-.05),rob(t)+.03,zz(t)])}ograja(G,T,.50,43,.016,2);
  // sidro ob boku, avtomobilske gume kot bokobrani
  const t=.075,x=s*(bok(t)*.86+.05);cev([[x,rob(t)-.55,zz(t)],[x,rob(t)-1.05,zz(t)-.02]],.035,21,0,6);cev([[x,rob(t)-.92,zz(t)-.20],[x,rob(t)-1.08,zz(t)],[x,rob(t)-.92,zz(t)+.20]],.035,21,0,6);
  for(const z of[-2.2,.6,3.4]){const X=s*(bok(tz(z))+.10),y=rob(tz(z))-.62;cev(krog(14,a=>[X,y+.21*Math.sin(a),z+.21*Math.cos(a)]),.075,21,0,7);cev([[X,y+.25,z],[s*bok(tz(z)),rob(tz(z)),z]],.012,23,0,4)}}
 zobla(G,-.34,.34,py(-3.9),py(-3.9)+.24,-4.02,-3.46,1,{t:.03,e:.10,nu:20});for(let i=0;i<4;i++)zobla(G,-.38+i*.19+.004,-.38+(i+1)*.19-.004,py(-3.9)+.23,py(-3.9)+.285,-4.06,-3.42,19,{t:.014,e:.08,nu:12});
 // krmilo in vijak
 mreza((u,v)=>[(u<.5?1:-1)*.05,mx(-1.35,.1,v),6.35+.55*Math.abs(u*2-1)],4,2,21,10);vijak(G,0,-.75,5.95,.45);
 return konec()}

// obalna tovorna ladja: hisa na krmi, odprto skladisce z bloki belega kamna, dvigalo
export function modelKamen(G,H){const{mreza,cev,kv,sk,konec}=G,{bok,rob,zz,tz}=H,ZK=11.5,vis=t=>mx(.55,1.0,om(t/.25)),P=velTrup(G,H,ZK,vis,90,48,39,.09,21),py=z=>P(tz(z)),VR=4;
 // hisa in mostisce na krmi
 const Y=py(7),Y1=Y+2.35,Y2=Y1+2.25;hisa(G,{z0:4.6,z1:9.9,w0:2.25,w1:2.20,y0:Y-.1,y1:Y1,sp:[],bo:[[.14,.24],[.44,.54],[.74,.84]],za:[],v0:.55,v1:.80,m:1,st:5});streha(G,2.5,4.3,10.3,Y1,1,.04);
 hisa(G,{z0:4.8,z1:8.2,w0:2.10,w1:2.0,y0:Y1+.05,y1:Y2,nag:-.2,sp:okna(5,.045,.035),bo:okna(3,.07,.06),za:[[.18,.36],[.64,.82]],v0:.44,v1:.88,m:1});streha(G,2.4,4.2,8.5,Y2,1,.05);
 for(const s of[-1,1])vrata(G,s*2.24,py(9)+.06,8.7,.76,1.86,s);
 const M=Y1+.14;G.lj.push({x:0,y:0,z:6.2,stoji:1,tla:M,volan:[0,M+.86,5.7,.30,.2]});kv([-2.0,M,4.9],[2.0,M,4.9],[2.0,M,8.1],[-2.0,M,8.1],39);sk(-1.9,1.9,M,M+.9,4.98,5.5,1,0,.05,21);cev(krog(24,a=>[.30*Math.cos(a),M+.86+.29*Math.sin(a),5.7-.06*Math.sin(a)]),.022,21,0,6);for(let i=0;i<3;i++){const a=i/3*2*PI+.5;cev([[0,M+.86,5.66],[.29*Math.cos(a),M+.86+.28*Math.sin(a),5.7]],.014,VR,0,5)}
 {const y=Y2+.12;cev([[0,y,6.6],[0,y+2.6,6.7]],.09,1,0,8);radar(G,0,y+1.3,6.5,1);cev([[-1.8,y,7.6],[-1.9,y+3.8,7.8]],.018,1,0,5);cev([[1.8,y,7.6],[1.9,y+3.2,7.8]],.018,1,0,5);for(const s of[-1,1])splav(G,[s*2.0,y+.26,6.55],[s*2.0,y+.26,7.85],.27);sk(-.07,.07,y+2.6,y+2.76,6.63,6.77,17,0,.02)}
 for(const s of[-1,1])bocnaLuc(G,s,2.03,Y2-.26,5.5,2);
 // dimnik in zadnja ograja
 zobla(G,-.62,.62,Y1+.08,Y1+1.92,8.65,9.75,90,{t:.13,e:.35,nu:30,n:.06});cev(krog(30,a=>{const e=v=>Math.sign(v)*Math.pow(Math.abs(v),.35);return[.63*e(Math.cos(a)),Y1+1.45,9.28+.56*e(Math.sin(a))]}),.05,1,0,7);cev([[0,Y1+1.85,9.2],[0,Y1+2.35,9.35]],.14,21,0,8);ograja(G,[[-2.35,Y1+.12,8.3],[-2.35,Y1+.12,10.15],[0,Y1+.12,10.2],[2.35,Y1+.12,10.15],[2.35,Y1+.12,8.3]],.95,1,.022,2);
 // skladisce: rob in bloki
 const h=py(-1),r=h+.75;for(const s of[-1,1])sk(Math.min(s*2.18,s*2.32),Math.max(s*2.18,s*2.32),h-.05,r,-6.6,3.2,90,0,.04);for(const z of[-6.6,3.1])sk(-2.32,2.32,h-.05,r,z,z+.14,90,0,.04);
 let n=0;for(let i=0;i<6;i++){const z=-6.25+i*1.56;for(let k=0;k<3;k++){const v=.95+.22*((i*5+k*3)%4)/3,x=-1.42+k*1.42,d=.05*Math.sin(n*2.3);sk(x-.62,x+.62,h+.05,h+.05+v,z+d,z+1.36+d,91,0,.05);if((i*3+k*2)%5>1){const w=.55+.2*((i+k)%2);sk(x-.55+d,x+.52+d,h+.08+v,h+.08+v+w,z+.10-d,z+1.22-d,91,0,.05)}n++}}
 // dvigalo med skladiscem in premcem
 {const y=py(-7.6);palica(G,[[0,y,-7.5],[0,y+5.6,-7.5]],v=>mx(.24,.17,v),22,0,16);zobla(G,-.42,.42,y-.02,y+.10,-7.92,-7.08,21,{t:.04,e:.6,nu:20});palica(G,[[0,y+4.9,-7.4],[1.1,y+6.7,-1.6]],v=>mx(.16,.09,v),22,0,12);cev([[0,y+5.6,-7.5],[1.1,y+6.7,-1.7]],.018,6,0,4);cev([[1.1,y+6.7,-1.7],[1.1,y+3.6,-1.7]],.016,6,0,4);zobla(G,.97,1.23,y+3.3,y+3.62,-1.83,-1.57,22,{t:.08,e:.5,nu:16});cev(Array.from({length:12},(_,i)=>{const a=i/11*PI*1.5+PI*.5;return[1.1,y+3.14+.13*Math.sin(a),-1.7+.13*Math.cos(a)]}),.03,4,0,8);luc(G,0,y+5.5,-7.2)}
 // premec
 for(const s of[-1,1]){const T=[];for(let i=0;i<=6;i++){const t=mx(.015,.17,i/6);T.push([s*(bok(t)-.08),rob(t)+.05,zz(t)])}ograja(G,T,.85,1,.022,2);for(const z of[-9.2,10.7]){const x=s*(bok(tz(z))-.5);for(const e of[-.18,.18])cev([[x,py(z),z+e],[x,py(z)+.5,z+e]],.08,21,0,9)}
  for(const z of[-5,-1.5,2,6]){const X=s*(bok(tz(z))+.14),y=rob(tz(z))-.8;cev(krog(16,a=>[X,y+.33*Math.sin(a),z+.33*Math.cos(a)]),.12,21,0,7);cev([[X,y+.4,z],[s*bok(tz(z)),rob(tz(z)),z]],.02,21,0,4)}}
 valj(G,-.7,.7,py(-9.2)+.46,-9.2,.25,VR,16);vrv(G,-1.0,py(-8.4)+.03,-8.4,.34);
 mreza((u,v)=>[(u<.5?1:-1)*.10,mx(-2.7,-.2,v),10.7+1.1*Math.abs(u*2-1)],4,2,21,10);vijak(G,0,-1.75,9.9,1.0);
 return konec()}
export function modelNevera(G,H){const{mreza,cev,kv,vrt,konec}=G,sk=zaobli(G),{bok,rob,zz,tz}=H,ZK=11.5,ZF=-6.6,tf=tz(ZF),vis=t=>t<tf?.18:mx(.95,1.02,om((t-tf)/.3)),P=velTrup(G,H,ZK,vis,47,48,39,.09,48),py=z=>P(tz(z)),VR=4;
 for(const s of[-1,1]){const A=[];for(let i=0;i<=36;i++){const t=mx(.03,.995,i/36);A.push([s*(bok(t)*(t<.2?.985:1)+.03),rob(t)-1.12,zz(t)])}cev(A,.08,47,0,6);// bok pod dvignjeno palubo
  }
 const d1=py(ZF+.05);kv([-bok(tf)+.05,d1,ZF],[bok(tf)-.05,d1,ZF],[bok(tf)-.05,rob(tf)-.18,ZF],[-bok(tf)+.05,rob(tf)-.18,ZF],48);
 // glavna hisa, mostisce nad njo
 const Y=py(-5),Y1=Y+2.45,Y2=Y1+2.35;hisa(G,{z0:-6.62,z1:.6,w0:2.25,w1:2.22,y0:Y-.1,y1:Y1,sp:[],bo:[[.10,.18],[.28,.36],[.64,.72]],za:[],v0:.58,v1:.80,m:48,st:5});streha(G,2.55,-6.75,1.3,Y1,48,.04);
 hisa(G,{z0:-6.55,z1:-3.1,w0:2.12,w1:2.02,y0:Y1+.05,y1:Y2,nag:-.22,sp:okna(5,.045,.035),bo:okna(3,.07,.06),za:[[.18,.36],[.64,.82]],v0:.46,v1:.88,m:48});streha(G,2.42,-7.15,-2.85,Y2,48,.05);
 for(const s of[-1,1]){vrata(G,s*2.24,py(-2.4)+.06,-2.5,.76,1.86,s);vrata(G,s*2.24,py(0)+.06,-.25,.76,1.86,s)}
 // mostisce od znotraj
 const M=Y1+.14;G.lj.push({x:0,y:0,z:-5.12,stoji:1,tla:M,volan:[0,M+.86,-5.62,.30,.2]});kv([-2.05,M,-6.5],[2.05,M,-6.5],[2.05,M,-3.15],[-2.05,M,-3.15],39);sk(-1.95,1.95,M,M+.92,-6.42,-5.85,48,0,.05,21);for(const x of[-1.25,-.55,.62,1.30]){sk(x-.26,x+.26,M+.92,M+1.16,-6.28,-6.10,21,0,.02);kv([x-.23,M+.94,-6.095],[x+.23,M+.94,-6.095],[x+.23,M+1.14,-6.095],[x-.23,M+1.14,-6.095],44)}cev(krog(24,a=>[.0+.30*Math.cos(a),M+.86+.29*Math.sin(a),-5.62-.06*Math.sin(a)]),.022,21,0,6);for(let i=0;i<3;i++){const a=i/3*2*PI+.5;cev([[0,M+.86,-5.66],[.29*Math.cos(a),M+.86+.28*Math.sin(a),-5.62]],.014,VR,0,5)}cev([[0,M+.86,-5.85],[0,M+.86,-5.64]],.035,VR,0,8);
 // streha mostisca: ograja, radarja, reflektorji, antene, splav
 {const y=Y2+.12;ograja(G,[[-2.25,y,-2.95],[-2.25,y,-4.4],[-2.25,y,-5.8],[-2.25,y,-7.0],[-.8,y,-7.05],[.8,y,-7.05],[2.25,y,-7.0],[2.25,y,-5.8],[2.25,y,-4.4],[2.25,y,-2.95]],.85,48,.022,2);cev([[0,y,-4.3],[0,y+2.5,-4.25]],.10,48,0,8);sk(-.9,.9,y+1.35,y+1.42,-4.7,-3.9,48,0,.02);radar(G,-.45,y+1.42,-4.4,1.1);radar(G,.35,y+2.45,-4.25,.85);krogla(G,1.3,y+.75,-3.6,.40,1);cev([[1.3,y,-3.6],[1.3,y+.45,-3.6]],.08,48,0,8);cev([[-1.9,y,-3.4],[-2.0,y+4.4,-3.1]],.018,1,0,5);cev([[1.95,y,-3.2],[2.1,y+5.0,-2.9]],.018,1,0,5);cev([[.9,y,-5.6],[.9,y+3.2,-5.5]],.014,1,0,5);
  for(const s of[-1,1]){cev([[s*1.7,y,-6.6],[s*1.7,y+.42,-6.6]],.04,VR,0,6);vrt([[0,-.16],[.13,-.15],[.20,.03],[.19,.11],[0,.11]],s*1.7,y+.55,-6.6,4,14);krogla(G,s*1.7,y+.58,-6.76,.12,17);splav(G,[s*1.95,y+.26,-5.3],[s*1.95,y+.26,-4.0],.25);obroc(G,s*2.30,y+.50,-6.3,.34,'x')}}
 for(const s of[-1,1])bocnaLuc(G,s,2.05,Y2-.28,-5.1,2);
 // dimnik in stopnisce za mostiscem
 zobla(G,-.58,.58,Y1+.08,Y1+1.78,-2.5,-1.42,47,{t:.12,e:.35,nu:30,n:.08});cev(krog(30,a=>{const e=v=>Math.sign(v)*Math.pow(Math.abs(v),.35);return[.59*e(Math.cos(a)),Y1+1.35,-1.96+.10+.55*e(Math.sin(a))]}),.045,48,0,7);cev([[-.2,Y1+1.7,-1.95],[-.2,Y1+2.25,-1.85]],.11,21,0,8);cev([[.2,Y1+1.7,-1.95],[.2,Y1+2.25,-1.85]],.11,21,0,8);ograja(G,[[-2.4,Y1+.12,-3.0],[-2.4,Y1+.12,-1.2],[-2.4,Y1+.12,1.15],[-.8,Y1+.12,1.2],[.8,Y1+.12,1.2],[2.4,Y1+.12,1.15],[2.4,Y1+.12,-1.2],[2.4,Y1+.12,-3.0]],.95,48,.022,2);
 // portal z jamborom, lestev, delovne luci
 const yp=py(1.8),YT=yp+9.2,ZP=1.85;for(const s of[-1,1]){cev([[s*2.35,yp,ZP],[s*1.25,YT,ZP-.1]],v=>mx(.15,.11,v),48,0,8);cev([[s*2.05,yp+2.6,ZP],[s*.2,YT-1.5,ZP-.1]],.045,48,0,5)}for(const h of[2.7,5.2,7.4]){const w=mx(2.35,1.25,h/9.2);cev([[-w,yp+h,ZP],[w,yp+h,ZP]],.07,48,0,6)}sk(-1.75,1.75,YT-.06,YT+.04,ZP-.55,ZP+.35,48,0,.02);ograja(G,[[-1.7,YT+.04,ZP-.5],[0,YT+.04,ZP-.5],[1.7,YT+.04,ZP-.5]],.55,48,.018,1);
 for(let i=0;i<17;i++){const h=.5+i*.5,w=mx(2.35,1.25,h/9.2);cev([[w-.02,yp+h,ZP-.02],[w-.02,yp+h,ZP-.36]],.016,48,0,4)}cev([[2.33,yp+.3,ZP-.36],[1.24,YT,ZP-.46]],.022,48,0,4);
 for(const x of[-1.5,-.5,.5,1.5])luc(G,x,YT-.16,ZP+.3);cev([[0,YT,ZP],[0,YT+2.7,ZP]],v=>mx(.08,.04,v),48,0,8);cev([[-.8,YT+1.6,ZP],[.8,YT+1.6,ZP]],.03,48,0,5);sk(-.07,.07,YT+2.7,YT+2.86,ZP-.07,ZP+.07,17,0,.02);
 // dvigalni rocici ob bokih (pokonci) in krmni zurav
 for(const s of[-1,1]){const a=[s*2.75,yp+.9,ZP+.5],b=[s*6.1,yp+8.6,ZP+.9],T=v=>[0,1,2].map(i=>mx(a[i],b[i],v)),D=[[0,.0,.20],[0,.0,-.20],[s*-.22,.16,0]];for(const q of D)cev([0,.5,1].map(v=>T(v).map((c,i)=>c+q[i]*(1-v*.65))),.045,48,0,5);for(let i=0;i<14;i++){const u=i/14,w=(i+1)/14,p=D[i%3],q=D[(i+1)%3];cev([T(u).map((c,k)=>c+p[k]*(1-u*.65)),T(w).map((c,k)=>c+q[k]*(1-w*.65))],.020,48,0,4)}
  cev([b,[s*1.25,YT,ZP]],.014,6,0,4);cev([T(.55),[s*1.25,YT-.2,ZP]],.012,6,0,4);cev([b,[b[0],b[1]-1.4,b[2]]],.012,6,0,4);mreza((u,v)=>{const q=v*.42;return[b[0]+(u-.5)*q*1.7,b[1]-1.4-q,b[2]+(v>.5?.03:0)]},2,2,21);cev([a,[s*(bok(tz(ZP+.4))-.12),yp+.1,ZP+.4]],.12,48,0,8);
  cev([[s*1.2,YT,ZP],[s*(bok(tz(8.6))-.15),rob(tz(8.6)),8.6]],.012,6,0,4);cev([[s*1.2,YT,ZP],[s*1.9,Y2+.1,-3.0]],.012,6,0,4)}
 palica(G,[[0,yp+2.8,ZP+.1],[0,yp+7.4,8.2]],v=>mx(.13,.08,v),48,0,12);cev([[0,yp+7.35,8.1],[0,YT+.1,ZP]],.014,6,0,4);cev([[0,yp+7.35,8.15],[0,yp+3.2,8.15]],.014,6,0,4);sk(-.12,.12,yp+2.75,yp+3.2,8.03,8.27,22,0,.04);cev([[0,YT+2.6,ZP],[0,rob(0)+.7,-11.5]],.012,6,0,4);cev([[0,YT+2.6,ZP],[0,Y2+2.6,-4.3]],.010,6,0,4);
 // delovna paluba: vitel, boben z vrvjo, loputa, zaboji, sodi, boje, mreze
 valj(G,-1.15,1.15,py(3.4)+.85,3.45,.52,33,20);for(const s of[-1,1]){valj(G,s*1.16,s*1.24,py(3.4)+.85,3.45,.74,43,22);sk(Math.min(s*1.26,s*1.46),Math.max(s*1.26,s*1.46),py(3.4),py(3.4)+1.0,3.15,3.75,21,0,.04)}
 sk(-.85,.85,py(5.4),py(5.4)+.34,4.75,5.95,48,0,.04,39);for(const[x,z,h,u]of[[-2.1,4.4,0,1],[-2.1,4.4,.26,1],[-2.1,4.9,0,1],[-2.1,5.4,0,0],[-2.1,5.4,.26,1],[-1.5,4.9,0,1]])zaboj(G,x,z,py(z)+.04+h,u,.28,.23);
 for(const[x,z]of[[2.2,3.9],[2.25,4.55],[2.2,5.2],[1.6,6.4]])vrt([[0,0],[.28,0],[.30,.04],[.29,.30],[.30,.32],[.29,.60],[.30,.62],[.28,.88],[.0,.88]],x,py(z)+.03,z,43,16);
 {let k=0;for(let j=0;j<3;j++)for(let i=0;i<7-j;i++){const z=6.35+i*.40+j*.2,x=-2.45+.05*Math.sin(i*3)+j*.10+((i+j)%2)*.16;krogla(G,x,py(7)+.28+j*.33,z,.205,k++%5===3?1:42)}ograja(G,[[-1.95,py(7)+.02,6.1],[-1.95,py(7)+.02,7.6],[-1.95,py(7)+.02,9.0]],1.0,48,.02,3)}
 mreze(G,1.55,py(7.4),7.5,.75,.55,.85);vrv(G,.1,py(7)+.03,6.9,.36);vedro(G,-.9,py(6.4)+.03,6.45);
 // zavetje na krmi
 {const y=py(9.6);hisa(G,{z0:8.7,z1:10.95,w0:1.75,w1:1.72,y0:y-.05,y1:y+2.15,sp:[],bo:[[.22,.42],[.58,.78]],za:[],v0:.58,v1:.80,m:48,st:5});streha(G,1.95,8.5,11.15,y+2.15,48,.05);kv([-.40,y+.05,8.69],[.40,y+.05,8.69],[.40,y+1.85,8.69],[-.40,y+1.85,8.69],19);luc(G,0,y+2.08,8.55);obroc(G,1.1,y+1.35,8.66,.34,'z')}
 // premec: ograja, vitlo, sidri, bitve
 for(const s of[-1,1]){const T=[];for(let i=0;i<=7;i++){const t=mx(.015,tf-.01,i/7);T.push([s*(bok(t)-.08),rob(t)+.05,zz(t)])}ograja(G,T,.95,48,.024,3);for(const z of[-9.4,10.6]){const x=s*(bok(tz(z))-.5);for(const e of[-.18,.18])cev([[x,py(z),z+e],[x,py(z)+.55,z+e]],.08,21,0,9)}
  const t=.09,x=s*(bok(t)*.80+.06),y=rob(t)-1.55,z=zz(t);sk(Math.min(x-.05,x+.05),Math.max(x-.05,x+.05),y-.55,y+.35,z-.06,z+.06,21,0,.02);cev([[x+s*.05,y-.28,z-.42],[x+s*.02,y-.60,z],[x+s*.05,y-.28,z+.42]],.075,21,0,6);
  for(const z of[-3,1,5,8.4]){const X=s*(bok(tz(z))+.14),y=rob(tz(z))-.95;cev(krog(16,a=>[X,y+.33*Math.sin(a),z+.33*Math.cos(a)]),.12,21,0,7);cev([[X,y+.4,z],[s*bok(tz(z)),rob(tz(z)),z]],.02,21,0,4)}}
 valj(G,-.75,.75,py(-8.8)+.48,-8.8,.26,VR,16);for(const s of[-1,1])valj(G,s*.80,s*1.10,py(-8.8)+.48,-8.8,.18,21,12);sk(-.30,.30,py(-8.8),py(-8.8)+.70,-9.0,-8.6,47,0,.05);cev([[0,rob(0)+.04,-11.55],[0,rob(0)+1.5,-11.5]],.035,48,0,6);sk(-.6,.6,py(-7.5),py(-7.5)+.45,-8.0,-7.1,48,0,.05);
 mreza((u,v)=>[(u<.5?1:-1)*.10,mx(-2.7,-.2,v),10.7+1.1*Math.abs(u*2-1)],4,2,21,10);vijak(G,0,-1.75,9.9,1.0);
 return konec()}
