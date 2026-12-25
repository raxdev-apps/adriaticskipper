// Potovalna jadrnica Sirena (15,2 m) in jadralna katamarana Kalipso (12 m) in Odisej (18,4 m).
// Oprema (jambor, bum, jadra) je risana v merah regatne jadrnice; ja.M in ja.G jo raztegneta: [vodoravno, navpicno, dvig, premik nazaj].
import {clovek} from './ribici.js';
import {ograja,radar} from './barke.js';
const PI=Math.PI,mx=(a,b,t)=>a+(b-a)*t,om=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),gl=(a,b,x)=>{const t=om((x-a)/(b-a));return t*t*(3-2*t)};
export const JA={sirena:{M:[1.18,1.0958,.3695,-.138],G:[1.114,1.1185,.250,-.298],K:[1.15,1.86]},
 kalipso:{M:[.98,.828,2.098,-.518],G:[.677,.9157,.758,-1.064],K:[1.85,2.78]},
 odisej:{M:[1.33,1.120,3.984,-.503],G:[1.025,1.3466,.703,-1.212],K:[.95,4.98]}};
// jambor s krizi, pripone, bum, skote in jadri
function oprema(G,ja,{pod,sir,zp,vis,skota,vitel,r=1,mj=3}){const{mreza,cev,kv,sk}=G,M=ja.M,g=ja.G,y=q=>q*M[1]+M[2],z=q=>q*M[0]+M[3],MZ=z(-.9),jz=q=>MZ+.35*(q-y(2.7))/(y(21.2)-y(2.7)),T=y(21.2);
 cev([pod,y(6),y(11),y(16),T].map(q=>[0,q,jz(q)]),v=>mx(.125,.066,v*v)*r,mj,0,14);sk(-.16*r,.16*r,pod-.03,pod+.08,MZ-.22*r,MZ+.20*r,3,0,.02);
 const R=[[y(8.2),1.02*r],[y(14.3),.74*r]];for(const s of[-1,1]){const V=[[s*sir,vis,zp]];for(const[q,l]of R){const e=[s*l,q+.10,jz(q)+.36];V.push(e);cev([[0,q,jz(q)],e],v=>mx(.05,.024,v),mj)}V.push([s*.05,T-.8,jz(T-.8)]);cev(V,.0075,6,0,4);cev([[s*sir*.96,vis,zp+.08],[s*.04,R[0][0]-.1,jz(R[0][0])]],.0065,6,0,4)}
 const G1=q=>q*g[1]+g[2],G2=q=>q*g[0]+g[3];cev([[0,G1(1.42),G2(-6.34)],[0,G1(17.6),jz(G1(17.6))-.05]],.030,4,0,6);
 cev([[0,T,jz(T)],[0,T+.55,jz(T)]],.009,6,0,4);sk(-.045,.045,T,T+.10,jz(T)-.05,jz(T)+.05,17,0,.01);
 mreza((u,v)=>[mx(-.012,.012,u),mx(-.09,.09,v)*(.3+.7*v),0],1,1,4,8);kv([0,-.012,-.42],[0,.012,-.42],[0,.012,.30],[0,-.012,.30],12,8);kv([0,-.10,.16],[0,.10,.16],[0,.10,.42],[0,-.10,.42],12,8);
 cev([[0,0,.05],[0,.02,2.5],[0,.03,5.5]],.085,4,1,12);cev([[0,.10,.12],[0,.15,2.4],[0,.11,5.2]],v=>.06+.11*Math.sin(PI*om(v*.9+.08)),1,1,10);if(M[2]<2)cev([[0,pod+.15,MZ+.12],[0,-.05,1.7]],.022,3,0,6,[0,1]);
 for(const x of[-1,1])cev([[x*.30,skota[0],skota[1]],[x*.04,-.08,4.6]],.008,6,0,4,[0,1]);for(const s of[-1,1])cev([[s*vitel[0],vitel[1],vitel[2]],[0,0,0]],.008,6,0,4,[0,7]);
 mreza((u,v)=>[u,v,0],18,30,54,2);mreza((u,v)=>[u,v,0],16,28,55,3)}
const kolo=({cev},x,y,z,r)=>{const K=[];for(let i=0;i<=28;i++){const a=i/28*2*PI;K.push([x+r*Math.cos(a),y+r*Math.sin(a),z])}cev(K,.018,9,4,7);for(let i=0;i<5;i++){const a=i/5*2*PI;cev([[x,y,z-.02],[x+r*Math.cos(a),y+r*Math.sin(a),z]],.010,4,4,5)}cev([[x,y,z-.22],[x,y,z+.02]],.035,4,4,8)};
const vitl=({vrt},x,y,z)=>vrt([[.10,0],[.10,.05],[.065,.07],[.06,.14],[.09,.18],[.09,.20],[.03,.21],[0,.21]],x,y,z,4);
const plavut=(G,x0,z0,y0,z1,y1,c0,c1,db)=>G.mreza((u,v)=>{const a=u*2*PI,q=(1-Math.cos(a))/2,c=mx(c0,c1,v);return[x0+db*Math.sin(a)*Math.sqrt(q)*2.6*(1-q)*c,mx(y0,y1,v),mx(z0,z1,v)+(q-.3)*c]},16,3,11);

export function modelSirena(G,H){const{mreza,cev,kv,sk,konec}=G,{bok,rob,zz,tz,pre}=H,ZK=7.6,ZS=2.0,KX=1.56,TL=.98,pal=(x,z)=>{const t=om(tz(z)),b=bok(t);return rob(t)+.06*(1-(x/b)**2)};
 for(const s of[-1,1]){mreza((u,v)=>{const q=pre(Math.pow(v,1.25),u);return[s*q[0],q[1],zz(Math.pow(v,1.25))]},22,54,56);mreza((u,v)=>{const z=mx(ZS,ZK,v),x=s*mx(KX,bok(tz(z)),u);return[x,pal(x,z),z]},4,18,2);
  const L=[];for(let i=0;i<=40;i++){const t=i/40;L.push([s*(bok(t)-.02),rob(t)+.03,zz(t)])}cev(L,.035,19,0,7);mreza((u,v)=>{const z=mx(ZS,ZK-.05,v);return[s*KX,mx(TL,pal(KX,z),u),z]},2,10,1)}
 mreza((u,v)=>{const z=mx(-ZK,ZS,v),x=(u*2-1)*bok(tz(z));return[x,pal(x,z),z]},24,34,2);
 {const n=20;for(let i=0;i<n;i++){const a=pre(1,i/n),b=pre(1,(i+1)/n);kv([-a[0],a[1],ZK],[a[0],a[1],ZK],[b[0],b[1],ZK],[-b[0],b[1],ZK],56)}kv([-KX,TL,ZK-.06],[KX,TL,ZK-.06],[KX,rob(1)+.03,ZK-.06],[-KX,rob(1)+.03,ZK-.06],1);sk(-bok(1),bok(1),rob(1)-.02,rob(1)+.05,ZK-.10,ZK+.02,19,0,.015);kv([-1.05,.62,ZK+.012],[1.05,.62,ZK+.012],[1.05,1.42,ZK+.012],[-1.05,1.42,ZK+.012],2)}
 // nizka nadgradnja z dolgimi stranskimi okni
 {const h=v=>.54*gl(-.02,.42,v),w=v=>mx(.60,1.52,Math.pow(gl(-.22,.72,v),.8)),F=(u,v)=>{const z=mx(-4.3,ZS,v),a=u*PI,c=Math.cos(a),x=-w(v)*Math.sign(c)*Math.pow(Math.abs(c),.40)*(1-.10*Math.sin(a));return[x,pal(x,z)-.03+h(v)*Math.pow(Math.max(0,Math.sin(a)),.40)+.03*Math.sin(a),z]};mreza(F,40,30,15);const yg=F(.5,1)[1];
  kv([-KX,TL,ZS],[KX,TL,ZS],[KX,pal(KX,ZS)+.02,ZS],[-KX,pal(KX,ZS)+.02,ZS],1);mreza((u,v)=>{const p=F(mx(.06,.94,u),1);return[p[0],mx(pal(KX,ZS),p[1],v),ZS+.004]},24,1,1);kv([-.38,TL,ZS+.012],[.38,TL,ZS+.012],[.38,yg-.06,ZS+.012],[-.38,yg-.06,ZS+.012],5);sk(-.42,.42,yg-.05,yg+.05,.9,ZS+.05,5,0,.03);
  for(const[z,a]of[[-3.0,.28],[-5.3,.30]]){const y=z>-4.3?F(.5,om((z+4.3)/(ZS+4.3)))[1]:pal(0,z);sk(-a,a,y-.02,y+.05,z-.28,z+.28,5,0,.02)}for(const s of[-1,1])for(const z of[-1.9,-.3])sk(s*.72-.17,s*.72+.17,F(.35,om((z+4.3)/(ZS+4.3)))[1]-.03,F(.35,om((z+4.3)/(ZS+4.3)))[1]+.03,z-.22,z+.22,5,0,.02);
  // lok s steklom nad vhodom
  mreza((u,v)=>{const a=mx(-1.42,1.42,u),x=1.78*Math.sin(a)/Math.sin(1.42),k=Math.cos(a);return[x,mx(1.72,2.92,Math.pow(k,.55)*1.02),1.72+.50*v+.22*(1-k)]},26,2,1);mreza((u,v)=>{const a=mx(-1.42,1.42,u),x=1.78*Math.sin(a)/Math.sin(1.42),k=Math.cos(a);return[x,mx(1.72,2.92,Math.pow(k,.55)*1.02)-.09,1.74+.46*v+.22*(1-k)]},26,1,1);
  mreza((u,v)=>{const a=mx(-1.15,1.15,u),x=1.78*Math.sin(a)/Math.sin(1.42),k=Math.cos(a),y1=mx(1.72,2.92,Math.pow(k,.55)*1.02)-.05;return[x*mx(.92,1,v),mx(Math.min(yg-.02,pal(x,.9)+.36),y1,v),mx(1.02,1.80,v)+.22*(1-k)]},22,2,5)}
 // kokpit: klopi, miza, dve krmili
 mreza((u,v)=>[mx(-KX,KX,u),TL,mx(ZS,ZK,v)],2,8,2);for(const s of[-1,1]){sk(Math.min(s*.92,s*KX),Math.max(s*.92,s*KX),TL,1.42,ZS,4.5,1,0,.03,2);sk(Math.min(s*.96,s*1.50),Math.max(s*.96,s*1.50),1.42,1.51,2.15,4.35,10,0,.04);sk(Math.min(s*1.44,s*1.72),Math.max(s*1.44,s*1.72),1.44,1.90,ZS,4.5,1,0,.06);
  vitl(G,s*1.66,1.88,3.2);vitl(G,s*1.72,pal(1.7,4.95),4.95);const x=s*1.15;sk(x-.13,x+.13,TL,1.80,5.10,5.30,1,0,.06);sk(x-.17,x+.17,1.78,2.04,5.06,5.17,21,0,.03);kv([x-.14,1.82,5.176],[x+.14,1.82,5.176],[x+.14,2.00,5.176],[x-.14,2.00,5.176],44);kolo(G,x,1.86,5.42,.50);sk(x-.36,x+.36,TL,1.42,6.20,6.85,1,0,.05,2)}
 sk(-.30,.30,TL,1.62,2.75,4.15,1,0,.03,2);sk(-.06,.06,TL,1.98,2.60,2.70,3,0,.02);clovek(G,KX>1.2?1.15:1.15,1.54,6.20,{tla:TL,volan:[1.15,1.86,5.42,.50,0]});clovek(G,-1.18,1.60,3.05,{tla:TL,druzba:0});
 oprema(G,JA.sirena,{pod:2.18,sir:2.12,zp:-.75,vis:1.72,skota:[2.94,2.05],vitel:[1.72,1.86,4.95],r:1.1});
 cev([[0,1.78,-7.45],[0,1.80,-8.15]],.07,1,0,8);cev([[0,1.72,-8.05],[0,1.50,-7.75],[0,1.62,-7.50]],.030,4,0,6);
 for(const s of[-1,1]){const O=[];for(let i=0;i<=8;i++){const t=.09+.80*i/8;O.push([s*(bok(t)-.09),rob(t)+.02,zz(t)])}ograja(G,O,.66,6,.011,2);const a=O[0],e=O[8];cev([[a[0],a[1]+.66,a[2]],[s*.34,2.50,-7.15],[s*.10,2.52,-7.62],[0,2.52,-7.66]],.015,4);cev([[s*.20,1.80,-7.1],[s*.27,2.50,-7.25]],.014,4);
  cev([[e[0],e[1]+.66,e[2]],[s*(bok(1)-.10),rob(1)+.68,7.45],[s*1.0,rob(1)+.68,7.50],[s*1.0,rob(1),7.50]],.015,4);sk(s*.25-.035,s*.25+.035,2.48,2.57,-7.40,-7.30,s>0?13:12,0,.01)}
 sk(1.70,1.77,2.28,2.36,7.44,7.51,17,0,.01);cev([[-1.62,1.62,7.48],[-1.62,2.95,7.80]],.012,19,0,6);mreza((u,v)=>[-1.62+.04*Math.sin(u*7),2.90-.42*v-.22*u,7.78+.62*u],8,3,42);
 plavut(G,0,.1,-.48,.4,-2.35,1.45,1.0,.10);mreza((u,v)=>{const a=u*2*PI,q=v*PI,r=.25*Math.sin(q);return[r*Math.cos(a),-2.45+r*Math.sin(a)*.85,.4-1.35*Math.cos(q)]},12,10,11);for(const s of[-1,1])plavut(G,s*1.15,6.2,-.05,6.3,-1.7,.48,.32,.10);
 return konec()}

// nadgradnja z zaobljenim tlorisom: obroc med dvema visinama in pokrov
export const se=(a,b,u,n=.42)=>{const t=u*2*PI,c=Math.cos(t),s=Math.sin(t);return[a*Math.sign(c)*Math.pow(Math.abs(c),n),b*Math.sign(s)*Math.pow(Math.abs(s),n)]};
export const obroc=({mreza},y0,a0,b0,z0,y1,a1,b1,z1,m)=>mreza((u,v)=>{const p=se(a0,b0,u),q=se(a1,b1,u);return[mx(p[0],q[0],v),mx(y0,y1,v),mx(z0,z1,v)+mx(p[1],q[1],v)]},56,1,m);
export const pokrov=({mreza},y,a,b,z,k,m)=>mreza((u,v)=>{const p=se(a*v,b*v,u);return[p[0],y+k*(1-v*v),z+p[1]]},56,5,m);
export const plosca=(G,y,a,b,z,d,k,m=1)=>{obroc(G,y,a-.05,b-.05,z,y+d*.4,a,b,z,m);obroc(G,y+d*.4,a,b,z,y+d,a-.06,b-.06,z,m);pokrov(G,y+d,a-.06,b-.06,z,k,m);pokrov(G,y,a-.05,b-.05,z,0,m)};
export const blaz=({sk},x0,x1,y,z0,z1,d=.10,m=10)=>sk(x0,x1,y,y+d,z0,z1,m,0,.045);

export function modelKatamaran(G,H,vr){const{mreza,cev,kv,sk,konec}=G,h=H.en,xk=H.xk,{bok,rob,zz,tz,pre}=h,V=vr==='odisej',L=V?18.4:12,ZK=L/2,D=V?2.45:1.86,mt=V?58:57,z0=V?-3.7:-2.7,z1=V?5.7:3.75,zb=V?-7.95:-5.25,N=xk-(V?.55:.42),XO=xk+bok(.6);
 for(const s of[-1,1]){for(const q of[-1,1])mreza((u,v)=>{const t=Math.pow(v,1.2),p=pre(t,u);return[s*xk+q*p[0],p[1],zz(t)]},18,46,mt);
  // paluba trupa in stopnice na krmi
  const ts=.80;mreza((u,v)=>{const t=v*ts,b=bok(t);return[s*xk+(u*2-1)*b,rob(t)+.05*(1-(u*2-1)**2),zz(t)]},8,26,1);const n=V?5:4,za=zz(ts),zd=(ZK-za)/n;for(let i=0;i<n;i++){const t=ts+(1-ts)*(i+.5)/n,b=bok(t)-.05,y=mx(D,V?.52:.46,(i+1)/n);sk(s*xk-b,s*xk+b,.2,y,za+i*zd,za+(i+1)*zd+.01,1,0,.02,2)}
  for(let i=0;i<16;i++){const a=pre(1,i/16),b=pre(1,(i+1)/16);kv([s*xk-a[0],a[1],ZK],[s*xk+a[0],a[1],ZK],[s*xk+b[0],b[1],ZK],[s*xk-b[0],b[1],ZK],mt)}
  for(const q of[-1,1]){const E=[];for(let i=0;i<=34;i++){const t=i/34;E.push([s*xk+q*(bok(t)-.02),rob(t)+.01,zz(t)])}cev(E,.03,1,0,6)}
  // okna v palubi, bitve, ograja, luci
  for(const f of V?[.10,.20,.34,.52]:[.14,.30,.50]){const z=zz(f);sk(s*xk-.22,s*xk+.22,rob(f)+.03,rob(f)+.08,z-.22,z+.22,5,0,.02)}for(const f of[.06,.74])sk(s*(xk+bok(f)*.55)-.04,s*(xk+bok(f)*.55)+.04,rob(f),rob(f)+.10,zz(f)-.13,zz(f)+.13,4,0,.03);
  const O=[];for(let i=0;i<=8;i++){const t=.03+.77*i/8;O.push([s*(xk+bok(t)-.09),rob(t)+.02,zz(t)])}ograja(G,O,.66,6,.012,2);cev([[O[0][0],O[0][1]+.66,O[0][2]],[s*xk,D+.78,zz(.012)],[s*(xk-bok(.05)+.05),D+.68,zz(.05)],[s*(xk-bok(.05)+.05),D,zz(.05)]],.016,4);
  sk(s*(xk+.12)-.035,s*(xk+.12)+.035,D+.76,D+.85,zz(.02),zz(.02)+.09,s>0?13:12,0,.01);plavut(G,s*xk,V?.4:.2,-.35,V?.6:.3,V?-1.35:-1.05,V?3.0:2.1,V?2.1:1.5,.05);plavut(G,s*xk,ZK-1.3,-.05,ZK-1.25,V?-1.15:-.95,.5,.36,.10);
  // mreza med trupoma
  mreza((u,v)=>[s*mx(.16,N,u),D-.13-.05*Math.sin(PI*u)*Math.sin(PI*v),mx(zb+.12,z0+.12,v)],8,8,59)}
 // most med trupoma, prednji nosilec, vzdolznik
 sk(-xk,xk,V?1.12:.86,D+.02,z0,z1,1,0,.08);mreza((u,v)=>[mx(-xk,xk,u),mx(V?1.12:.86,D,v),z0-.34*Math.sin(PI*v*.9)*1.0],2,8,1);cev([[-xk,D-.12,zb],[0,D-.06,zb],[xk,D-.12,zb]],V?.13:.095,4,0,12);cev([[0,D-.08,zb-.25],[0,D-.06,z0+.2]],V?.12:.085,1,0,10);cev([[-xk*.8,D-.10,zb],[0,D+(V?.62:.46),zb],[xk*.8,D-.10,zb]],.022,4,0,6);sk(-.09,.09,D-.12,D+.05,zb-.40,zb-.05,4,0,.03);
 // salon: beli rob, temno steklo naokoli, streha
 const A=V?3.35:2.50,zc=V?-.35:-.40,B=V?3.1:2.2,Y0=D-.02,Y1=V?4.05:3.12,vs=Y1-Y0;obroc(G,Y0,A,B,zc,Y0+vs*.26,A-.05,B-.10,zc+.06,1);obroc(G,Y0+vs*.26,A-.055,B-.11,zc+.06,Y0+vs*.80,A-.24,B-.52,zc+.34,60);obroc(G,Y0+vs*.80,A-.22,B-.48,zc+.32,Y1,A-.20,B-.44,zc+.32,1);
 for(const a of V?[.09,.41,.62,.70,.80,.88]:[.09,.41,.66,.75,.84]){const p=se(A-.045,B-.10,a),q=se(A-.23,B-.51,a);cev([[p[0],Y0+vs*.26,zc+.06+p[1]],[q[0],Y0+vs*.80,zc+.34+q[1]]],.035,1,0,5)}
 mreza((u,v)=>[mx(-xk+.35,xk-.35,u),D+.03,mx(z0+B*2-(V?.5:.35),z1,v)],2,6,2);kv([-1.0,D+.05,zc+B-.02],[1.0,D+.05,zc+B-.02],[1.0,Y1-.12,zc+B-.10],[-1.0,Y1-.12,zc+B-.10],60);
 const PO=(x,z,a,b)=>cev([[x,a,z],[x,b,z]],.045,V?1:4,0,8);
 if(!V){// manjsi: krmilo na desni, streha nad kokpitom na levi
  plosca(G,Y1,A-.12,B-.36,zc+.32,.08,.10);sk(-2.42,1.18,Y1-.02,Y1+.07,1.55,3.95,1,0,.04);for(const x of[-2.30,1.06])PO(x,3.80,D,Y1);sk(-2.35,-1.75,D,D+.44,1.85,3.70,1,0,.04);blaz(G,-2.33,-1.77,D+.44,1.88,3.68);sk(-2.35,.95,D,D+.44,3.25,3.74,1,0,.04);blaz(G,-2.33,.93,D+.44,3.27,3.72);sk(-1.35,-.35,D+.62,D+.68,2.25,2.95,2,0,.02);cev([[-.85,D,2.6],[-.85,D+.62,2.6]],.05,4,0,8);
  sk(1.32,2.34,D,D+.36,1.62,3.0,1,0,.04,2);sk(1.52,2.18,D+.36,D+.74,2.40,2.86,1,0,.05);blaz(G,1.54,2.16,D+.74,2.40,2.86,.08);sk(1.55,2.15,D+.36,2.62,1.60,1.74,1,0,.04);sk(1.55,2.15,2.60,2.95,1.58,1.68,21,0,.03);kv([1.62,2.68,1.688],[2.08,2.68,1.688],[2.08,2.92,1.688],[1.62,2.92,1.688],44);kolo(G,1.85,2.78,1.92,.36);clovek(G,1.85,2.74,2.52,{tla:D+.36,volan:[1.85,2.78,1.92,.36,0]});clovek(G,-2.05,D+.58,2.5,{tla:D,druzba:0});
  for(const s of[-1,1]){blaz(G,s*1.2-.5,s*1.2+.5,Y1+.13,-.9,.6,.07)}
  oprema(G,JA.kalipso,{pod:Y1+.12,sir:xk+.55,zp:-.55,vis:D,skota:[Y1+.09,3.75],vitel:[1.6,Y1+.12,.6],r:1,mj:1});vitl(G,1.25,Y1+.08,1.0);vitl(G,-1.25,Y1+.08,1.0)
 }else{// velik: zgornji most s streho, sedezna na premcu, gumenjak na krmi
  const F=Y1+.14;plosca(G,Y1,A-.02,B+1.0,zc+1.35,.12,.02);for(const x of[-2.95,2.95])PO(x,z1-.35,D,Y1);
  obroc(G,F,2.55,2.45,1.15,F+.62,2.45,2.35,1.15,1);cev(Array.from({length:49},(_,i)=>{const p=se(2.45,2.35,i/48);return[p[0],F+.64,1.15+p[1]]}),.035,4,0,6);mreza((u,v)=>{const p=se(2.45-.25*v,2.35-.32*v,mx(.54,.96,u));return[p[0],F+.62+.42*v,1.15+p[1]]},24,1,60);mreza((u,v)=>[mx(-2.4,2.4,u),F+.03,mx(-1.1,3.4,v)],2,2,2);
  const S=F+2.12;for(const[x,z]of[[-2.15,-.75],[2.15,-.75],[-2.15,3.05],[2.15,3.05]])cev([[x,F+.5,z],[x*.95,S,z*.97]],.05,1,0,8);plosca(G,S,2.45,2.35,1.15,.10,.06);
  sk(.35,1.55,F,F+.52,.62,1.10,1,0,.05);blaz(G,.37,1.53,F+.52,.62,1.10);blaz(G,.37,1.53,F+.58,1.06,1.18,.42);sk(.45,1.45,F,F+.78,-.62,-.34,1,0,.05);sk(.50,1.40,F+.74,F+1.02,-.60,-.46,21,0,.03);kv([.56,F+.78,-.452],[1.34,F+.78,-.452],[1.34,F+.98,-.452],[.56,F+.98,-.452],44);kolo(G,.95,F+.79,-.16,.36);clovek(G,.95,F+.64,.66,{tla:F,volan:[.95,F+.79,-.16,.36,0]});
  sk(-2.25,-1.60,F,F+.42,-.2,3.1,1,0,.05);blaz(G,-2.22,-1.62,F+.42,-.16,3.06);sk(-2.25,1.6,F,F+.42,2.5,3.12,1,0,.05);blaz(G,-2.22,1.58,F+.42,2.52,3.08);sk(-1.2,-.1,F+.60,F+.67,.9,1.9,2,0,.02);cev([[-.65,F,1.4],[-.65,F+.6,1.4]],.06,4,0,8);clovek(G,-1.95,F+.57,1.5,{tla:F,druzba:0});clovek(G,-1.93,F+.57,2.35,{tla:F,druzba:1});
  for(const s of[-1,1]){sk(Math.min(s*.8,s*2.5),Math.max(s*.8,s*2.5),D,D+.36,z0-.05,z0+.62,1,0,.05);blaz(G,Math.min(s*.82,s*2.48),Math.max(s*.82,s*2.48),D+.36,z0-.02,z0+.58)}
  sk(-3.05,-2.35,D,D+.44,3.0,5.3,1,0,.05);blaz(G,-3.02,-2.38,D+.44,3.05,5.25);sk(-3.05,2.2,D,D+.44,4.95,5.62,1,0,.05);blaz(G,-3.02,2.18,D+.44,4.97,5.58);sk(-1.9,.4,D+.70,D+.77,3.6,4.6,2,0,.03);for(const x of[-1.4,-.1])cev([[x,D,4.1],[x,D+.7,4.1]],.06,4,0,8);
  // pomozni gumenjak na nosilcih
  for(const x of[-1.3,1.3])cev([[x,D+.1,z1-.1],[x,D+.55,z1+.5],[x,D+.50,z1+1.7]],.05,4,0,6);cev([[-1.7,1.95,z1+.75],[1.0,1.95,z1+.72],[1.75,2.02,z1+1.15],[1.0,1.95,z1+1.60],[-1.7,1.95,z1+1.58]],.20,48,0,10);sk(-1.6,1.2,1.78,1.88,z1+.75,z1+1.6,21,0,.03);sk(-1.98,-1.70,1.70,2.40,z1+1.0,z1+1.35,3,0,.05);
  oprema(G,JA.odisej,{pod:Y1+.10,sir:xk+.75,zp:-.55,vis:D,skota:[S+.18,3.1],vitel:[2.3,Y1+.2,-1.3],r:1.45,mj:1});radar(G,0,13.2,-1.55,.7);vitl(G,2.3,Y1+.14,-1.3);vitl(G,-2.3,Y1+.14,-1.3)}
 sk(XO-.5,XO-.43,D+.72,D+.80,zz(.80),zz(.80)+.07,17,0,.01);
 return konec()}
